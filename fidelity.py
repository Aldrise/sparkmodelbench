# SPDX-License-Identifier: AGPL-3.0-only
"""Prompt-logprob distribution fidelity (short mixed + 32K long-context NLL)."""
import hashlib
import json
import math
from pathlib import Path
import time
import urllib.error
import urllib.request


def _extract_token_logprobs(data):
    choices = data.get("choices") or []
    if not choices:
        return None
    choice = choices[0]
    lp = choice.get("logprobs")
    if isinstance(lp, dict):
        if isinstance(lp.get("token_logprobs"), list):
            return lp["token_logprobs"]
        if isinstance(lp.get("content"), list):
            return [row.get("logprob") for row in lp["content"] if isinstance(row, dict)]
    prompt_lp = choice.get("prompt_logprobs")
    if isinstance(prompt_lp, list):
        out = []
        for row in prompt_lp:
            if row is None:
                out.append(None)
            elif isinstance(row, dict) and row:
                first = next(iter(row.values()))
                out.append(first.get("logprob") if isinstance(first, dict) else first)
            else:
                out.append(None)
        return out
    return None


def _score_chunk(base, model, key, text, skip_tokens, timeout=900):
    body = {
        "model": model,
        "prompt": text,
        "max_tokens": 1,
        "temperature": 0,
        "echo": True,
        "logprobs": 1,
    }
    headers = {"Content-Type": "application/json"}
    if key:
        headers["Authorization"] = "Bearer " + key
    req = urllib.request.Request(
        base + "/v1/completions",
        json.dumps(body).encode("utf-8"),
        headers=headers,
    )
    t0 = time.monotonic()
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        detail = ""
        try:
            detail = exc.read().decode("utf-8", errors="replace")[:200].strip()
        except OSError:
            pass
        finally:
            code = exc.code
            reason = exc.reason
            exc.close()
        if code in (400, 404, 405, 422, 501):
            return {"unsupported": f"HTTP {code}: {detail or reason}"}
        raise RuntimeError(f"HTTP {code}: {detail or reason}") from exc
    elapsed = time.monotonic() - t0
    if isinstance(data, dict) and data.get("error"):
        msg = str(data["error"])[:200]
        return {"unsupported": msg}
    raw_lps = _extract_token_logprobs(data)
    if not raw_lps:
        return {"unsupported": "server response omitted logprobs.token_logprobs"}
    usage = data.get("usage") or {}
    prompt_tokens = usage.get("prompt_tokens")
    if isinstance(prompt_tokens, int) and prompt_tokens > 0 and len(raw_lps) >= prompt_tokens:
        prompt_lps = raw_lps[:prompt_tokens]
    elif len(raw_lps) > 1:
        prompt_lps = raw_lps[:-1]
    else:
        return {"unsupported": "server did not echo prompt token logprobs"}
    if len(prompt_lps) < max(skip_tokens + 32, 64):
        return {"unsupported": f"echoed prompt logprobs too short ({len(prompt_lps)} tokens)"}
    tail = prompt_lps[skip_tokens:]
    nll_sum = 0.0
    scored = 0
    non_finite = 0
    for val in tail:
        if val is None:
            continue
        if not isinstance(val, (int, float)) or not math.isfinite(val):
            non_finite += 1
            continue
        # Clamp tiny positive float noise (e.g. +1e-6) to 0.0; reject absurd positive values.
        if val > 0.01:
            non_finite += 1
            continue
        nll_sum += -min(0.0, float(val))
        scored += 1
    if scored < 32:
        return {"unsupported": f"too few finite prompt logprobs ({scored})"}
    mean_nll = nll_sum / scored
    return {
        "prompt_tokens": int(prompt_tokens) if isinstance(prompt_tokens, int) else len(prompt_lps),
        "scored_tokens": scored,
        "nll_sum": round(nll_sum, 6),
        "mean_nll": round(mean_nll, 6),
        "ppl": round(math.exp(min(mean_nll, 50.0)), 4),
        "non_finite": non_finite,
        "wall_s": round(elapsed, 3),
    }


def _aggregate(rows):
    scored = sum(r["scored_tokens"] for r in rows)
    nll_sum = sum(r["nll_sum"] for r in rows)
    non_finite = sum(r["non_finite"] for r in rows)
    wall_s = sum(r["wall_s"] for r in rows)
    mean_nll = (nll_sum / scored) if scored else None
    return {
        "chunks": len(rows),
        "scored_tokens": scored,
        "mean_nll": round(mean_nll, 6) if mean_nll is not None else None,
        "ppl": round(math.exp(min(mean_nll, 50.0)), 4) if mean_nll is not None else None,
        "non_finite": non_finite,
        "wall_s": round(wall_s, 2),
    }


def measure_fidelity(base, model, key, corpus_path, context_limit, portable, settings):
    corpus_file = Path(corpus_path)
    raw_bytes = corpus_file.read_bytes()
    corpus_sha = hashlib.sha256(raw_bytes).hexdigest()
    corpus = json.loads(raw_bytes.decode("utf-8"))
    skip_tokens = int(settings.get("skip_tokens", corpus.get("skip_tokens", 32)))
    timeout = int(settings.get("timeout_s", 900))

    if portable:
        summary = {
            "supported": False,
            "reason": "chat-only portable mode; prompt logprobs require /v1/completions",
            "corpus_sha256": corpus_sha,
        }
        return summary, {"summary": summary, "chunks": []}

    short_rows = []
    raw_chunks = []
    for item in corpus["short"]:
        rec = _score_chunk(base, model, key, item["text"], skip_tokens, timeout=timeout)
        if "unsupported" in rec:
            summary = {
                "supported": False,
                "reason": rec["unsupported"],
                "corpus_sha256": corpus_sha,
            }
            return summary, {"summary": summary, "chunks": raw_chunks}
        row = {"id": item["id"], "category": item["category"], "bucket": "short", **rec}
        short_rows.append(row)
        raw_chunks.append(row)

    long_item = corpus.get("long_32k")
    long_summary = None
    all_rows = list(short_rows)
    if long_item:
        min_ctx = int(long_item.get("min_context", 36864))
        if context_limit and context_limit < min_ctx:
            long_summary = {"skip": f"context limit ({context_limit}) below {min_ctx}"}
        else:
            try:
                rec = _score_chunk(base, model, key, long_item["text"], skip_tokens, timeout=timeout)
            except (RuntimeError, OSError, ValueError) as exc:
                rec = {"unsupported": str(exc)[:200]}
            if "unsupported" in rec:
                long_summary = {"error": rec["unsupported"]}
            else:
                row = {"id": long_item["id"], "category": long_item["category"], "bucket": "long_32k", **rec}
                raw_chunks.append(row)
                all_rows.append(row)
                long_summary = {
                    "prompt_tokens": row["prompt_tokens"],
                    "scored_tokens": row["scored_tokens"],
                    "mean_nll": row["mean_nll"],
                    "ppl": row["ppl"],
                    "non_finite": row["non_finite"],
                    "wall_s": row["wall_s"],
                }

    summary = {
        "supported": True,
        "corpus_sha256": corpus_sha,
        "skip_tokens": skip_tokens,
        "short": _aggregate(short_rows),
        "long_32k": long_summary,
        "overall": _aggregate(all_rows),
    }
    return summary, {"summary": summary, "chunks": raw_chunks}
