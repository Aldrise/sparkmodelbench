#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
"""Validate leaderboard runs and compile site/data/leaderboard.json."""
import argparse
import json
import math
from pathlib import Path
from statistics import median
import sys

ROOT = Path(__file__).resolve().parent.parent
RUNS_DIR = ROOT / "leaderboard" / "runs"
OUT_PATH = ROOT / "site" / "data" / "leaderboard.json"

REQUIRED_ENTRY_FIELDS = (
    "id",
    "date",
    "model_family",
    "model_display",
    "engine_display",
    "engine_vendor",
    "hardware_short",
    "hardware_group",
    "precision_short",
    "fidelity",
    "provenance",
)
VALID_PROVENANCE = {"enntity-verified", "community"}
VALID_FIDELITY = {"lossless", "calibrated", "lossy"}

SCORING_WEIGHTS = {
    "quality": 25,
    "fidelity": 20,
    "c4": 20,
    "prefill": 15,
    "decode": 12,
    "concurrency": 8,
}

# Fixed distribution-fidelity anchors (nats above per-model reference NLL).
FIDELITY_DEADBAND_NATS = 0.015
FIDELITY_SPAN_NATS = 0.12
FIDELITY_UNVERIFIED_CREDIT = 0.45


def _round(v, digits=2):
    if v is None:
        return None
    return round(v, digits)


def _geomean(values):
    nums = [v for v in values if isinstance(v, (int, float)) and v > 0]
    if not nums:
        return None
    return math.exp(sum(math.log(x) for x in nums) / len(nums))


def _nll_bucket_score(mean_nll, ref_nll, non_finite=0, scored_tokens=0, max_pts=4.0):
    """Score one prompt-logprob bucket (short or 32K) against its official-checkpoint anchor.

    Uses absolute drift |mean_nll - ref_nll| beyond a 0.015-nat kernel-noise deadband so both
    degraded (+ΔNLL) and logit-flattened/smoothed (-ΔNLL) lossy re-quants are detected fairly.
    """
    if mean_nll is None or ref_nll is None:
        return max_pts * FIDELITY_UNVERIFIED_CREDIT
    drift = abs(mean_nll - ref_nll)
    excess = max(0.0, drift - FIDELITY_DEADBAND_NATS)
    base = max_pts * max(0.0, 1.0 - excess / FIDELITY_SPAN_NATS)
    if non_finite and scored_tokens:
        finite_ratio = max(0.0, 1.0 - (non_finite / max(scored_tokens + non_finite, 1)))
        base *= finite_ratio
    return base


def compute_composite(metrics, fidelity_anchor=None):
    """Compute transparent 0-100 SparkIndex v2 composite score with 6 pillars.

    45% Quality, Long-Context Recall & Distribution Fidelity:
      - Agentic Quality & Gates (25 pts): 20 * (12-task quality pass rate)
            + 5 * (15 decode completion gates pass rate)
      - Long-Context Recall & Fidelity (20 pts):
            12 * (2-hop needles pass rate) * (0.85 + 0.15 * depths_run / 4)
            + 4 * short prompt-logprob fidelity (ΔNLL <= 0.015 full; 0 at +0.135; 1.8 if unverified)
            + 4 * 32K prompt-logprob fidelity (ΔNLL <= 0.015 full; 0 at +0.135; 1.8 if unverified)

    55% Real-World Serving Performance:
      - Real-World Staggered C4 (20 pts): 13 * min(1, 20s / wall_s)
            + 4 * min(1, 1.5s / max_gap_s) + 3 if all 4 streams complete
      - Long-Context Prefill & Replay (15 pts): 9 * min(1, geomean(8K..128K) / 6000)
            + 6 * min(1, 0.20s / replay_32k_ttft_s)
      - Interactive Decode (12 pts): 12 * min(1, geomean(code, prose, struct) / 100)
      - Multi-Stream Concurrency (8 pts): 8 * min(1, (0.4*C4 + 0.6*C8) / 220)
    """
    # 1. Agentic Quality & Output Gates (25)
    q = metrics["quality"]
    q_rate = (q["passed"] / q["total"]) if q["total"] else 0.0
    g_rate = (metrics["gates_passed"] / metrics["gates_total"]) if metrics["gates_total"] else 0.0
    p_quality = 20.0 * q_rate + 5.0 * g_rate

    # 2. Long-Context Recall & Distribution Fidelity (20)
    needles = metrics.get("needles")
    if needles and needles.get("total"):
        depths_total = max(int(needles.get("depths_total") or 4), 1)
        depths_run = int(needles.get("depths_run") or 0)
        cov_factor = 0.85 + 0.15 * min(1.0, depths_run / depths_total)
        p_needles = 12.0 * (needles["passed"] / needles["total"]) * cov_factor
    else:
        p_needles = 0.0

    fid = metrics.get("fidelity") or {}
    anchor = fidelity_anchor or {}
    if fid.get("supported"):
        p_fid_short = _nll_bucket_score(
            fid.get("short_nll"),
            anchor.get("short_nll"),
            non_finite=fid.get("short_non_finite", 0),
            scored_tokens=fid.get("short_tokens", 0),
            max_pts=4.0,
        )
        p_fid_long = _nll_bucket_score(
            fid.get("long_32k_nll"),
            anchor.get("long_32k_nll"),
            non_finite=fid.get("long_32k_non_finite", 0),
            scored_tokens=fid.get("long_32k_tokens", 0),
            max_pts=4.0,
        )
    else:
        p_fid_short = 4.0 * FIDELITY_UNVERIFIED_CREDIT
        p_fid_long = 4.0 * FIDELITY_UNVERIFIED_CREDIT
    p_fidelity = p_needles + p_fid_short + p_fid_long

    # 3. Real-World Staggered C4 (20)
    c4 = metrics["c4"]
    if c4 and c4.get("median_wall_s"):
        wall_pts = 13.0 * min(1.0, 20.0 / max(c4["median_wall_s"], 1.0))
        gap = c4.get("max_gap_s")
        gap_pts = 4.0 * min(1.0, 1.5 / max(gap, 0.1)) if gap is not None else 0.0
        comp_pts = 3.0 if c4.get("all_complete") else 0.0
        p_c4 = wall_pts + gap_pts + comp_pts
    else:
        p_c4 = 0.0

    # 4. Long-Context Prefill & Prefix Replay (15)
    pf = metrics["prefill"]
    cold_vals = [
        pf[d]["cold_tokens_s"]
        for d in ("8192", "32768", "65536", "131072")
        if d in pf and not pf[d].get("skip") and pf[d].get("cold_tokens_s")
    ]
    cold_gm = _geomean(cold_vals)
    cold_pts = 9.0 * min(1.0, cold_gm / 6000.0) if cold_gm else 0.0
    rep32 = pf.get("32768", {}).get("replay_ttft_s")
    if rep32 is None:
        rep32 = pf.get("8192", {}).get("replay_ttft_s")
    replay_pts = 6.0 * min(1.0, 0.20 / max(rep32, 0.01)) if rep32 is not None else 0.0
    p_prefill = cold_pts + replay_pts

    # 5. Interactive Decode (12)
    dec = metrics["decode"]
    dec_gm = _geomean([dec.get(k, {}).get("tokens_s") for k in ("code", "prose", "structured")])
    p_decode = 12.0 * min(1.0, dec_gm / 100.0) if dec_gm else 0.0

    # 6. Multi-Stream Concurrency (8)
    conc = metrics["concurrency"]
    c4_agg = conc.get("4", {}).get("aggregate_tokens_s")
    c8_agg = conc.get("8", {}).get("aggregate_tokens_s")
    if c4_agg is not None and c8_agg is not None:
        p_conc = 8.0 * min(1.0, (0.4 * c4_agg + 0.6 * c8_agg) / 220.0)
    elif c8_agg is not None:
        p_conc = 8.0 * min(1.0, c8_agg / 220.0)
    else:
        p_conc = 0.0

    total = p_quality + p_fidelity + p_c4 + p_prefill + p_decode + p_conc
    return {
        "total": round(total, 1),
        "pillars": {
            "quality": round(p_quality, 1),
            "fidelity": round(p_fidelity, 1),
            "c4": round(p_c4, 1),
            "prefill": round(p_prefill, 1),
            "decode": round(p_decode, 1),
            "concurrency": round(p_conc, 1),
        },
        "subscores": {
            "needles": round(p_needles, 1),
            "fidelity_short": round(p_fid_short, 1),
            "fidelity_32k": round(p_fid_long, 1),
        },
    }


def load_and_validate_run(run_dir: Path):
    errors = []
    entry_path = run_dir / "entry.json"
    result_path = run_dir / "result.json"
    conc_path = run_dir / "concurrency.json"

    if not entry_path.is_file():
        return None, [f"{run_dir.name}: missing entry.json"]
    if not result_path.is_file():
        return None, [f"{run_dir.name}: missing result.json"]

    entry = json.loads(entry_path.read_text())
    result = json.loads(result_path.read_text())

    for field in REQUIRED_ENTRY_FIELDS:
        if not entry.get(field):
            errors.append(f"{run_dir.name}: entry.json missing required field '{field}'")

    if entry.get("id") != run_dir.name:
        errors.append(f"{run_dir.name}: entry.json id '{entry.get('id')}' != directory name")

    if entry.get("provenance") not in VALID_PROVENANCE:
        errors.append(f"{run_dir.name}: invalid provenance '{entry.get('provenance')}'")

    if entry.get("fidelity") not in VALID_FIDELITY:
        errors.append(f"{run_dir.name}: invalid fidelity '{entry.get('fidelity')}' (expected {sorted(VALID_FIDELITY)})")

    if "lanes" not in result or "appliance" not in result:
        errors.append(f"{run_dir.name}: result.json missing 'lanes' or 'appliance'")
        return None, errors

    lanes = dict(result["lanes"])
    if conc_path.is_file():
        conc_data = json.loads(conc_path.read_text())
        if "lanes" in conc_data and "concurrency" in conc_data["lanes"]:
            lanes["concurrency"] = conc_data["lanes"]["concurrency"]
        elif isinstance(conc_data, dict) and "1" in conc_data:
            lanes["concurrency"] = conc_data

    appliance = result["appliance"]

    # Decode summary
    decode_lane = lanes.get("decode", {})
    decode = {}
    gates_passed = 0
    gates_total = 0
    for workload in ("code", "prose", "structured"):
        row = decode_lane.get(workload)
        if row:
            g = row.get("gate", {})
            gp = int(g.get("passed", 0))
            gt = int(g.get("total", 0))
            gates_passed += gp
            gates_total += gt
            decode[workload] = {
                "tokens_s": _round(row.get("tokens_s"), 2),
                "last_s": _round(row.get("last_s"), 2),
                "output_tokens": int(round(median(row["output_tokens"]))) if row.get("output_tokens") else None,
                "gate_passed": gp,
                "gate_total": gt,
            }

    # Prefill summary
    prefill_lane = lanes.get("prefill", {})
    prefill = {}
    cold_cache_verified_all = True
    any_prefill = False
    for depth_key, row in prefill_lane.items():
        depth = str(depth_key)
        if "skip" in row:
            prefill[depth] = {"skip": row["skip"]}
        else:
            any_prefill = True
            cold = row["cold"]
            replay = row["warm_replay"]
            observed = cold.get("cached_tokens") or []
            verified = bool(observed) and all(n == 0 for n in observed)
            if not verified:
                cold_cache_verified_all = False
            prefill[depth] = {
                "cold_ttft_s": _round(cold.get("ttft_s"), 3),
                "cold_tokens_s": _round(cold.get("tokens_s"), 1),
                "replay_ttft_s": _round(replay.get("ttft_s"), 3),
                "replay_tokens_s": _round(replay.get("tokens_s"), 1),
                "cold_cache_verified": verified,
            }

    # Staggered C4 summary
    c4_lane = lanes.get("c4", {})
    c4_rounds = []
    measured_walls = []
    measured_gaps = []
    measured_all_complete = True
    for name, row in c4_lane.items():
        streams = row.get("streams", [])
        gaps = [s["max_visible_gap_s"] for s in streams if s.get("max_visible_gap_s") is not None]
        max_gap = max(gaps) if gaps else None
        complete = bool(row.get("complete"))
        c4_rounds.append({
            "round": name,
            "wall_s": _round(row.get("wall_s"), 2),
            "ttfts_s": [_round(s.get("ttft_s"), 2) for s in streams],
            "max_gap_s": _round(max_gap, 2),
            "complete": complete,
        })
        if name != "warmup":
            if row.get("wall_s") is not None:
                measured_walls.append(row["wall_s"])
            if max_gap is not None:
                measured_gaps.append(max_gap)
            if not complete:
                measured_all_complete = False

    c4_summary = None
    if c4_rounds:
        c4_summary = {
            "median_wall_s": _round(median(measured_walls), 2) if measured_walls else None,
            "max_gap_s": _round(max(measured_gaps), 2) if measured_gaps else None,
            "all_complete": measured_all_complete,
            "rounds": c4_rounds,
        }

    # Quality summary
    quality_lane = lanes.get("quality", {})
    quality_passed_tasks = set(entry.get("quality_passed_tasks") or [])
    quality_tasks = []
    q_passed = 0
    q_total = 0
    q_wall_total = 0.0
    for task_name, row in quality_lane.items():
        q_total += 1
        raw_passed = bool(row.get("passed"))
        if raw_passed:
            q_passed += 1
        eff_passed = (task_name in quality_passed_tasks) if quality_passed_tasks else raw_passed
        wall = row.get("wall_s")
        if isinstance(wall, (int, float)):
            q_wall_total += wall
        quality_tasks.append({
            "task": task_name,
            "passed": eff_passed,
            "raw_passed": raw_passed,
            "finished": bool(row.get("finished")),
            "wall_s": _round(wall, 2),
            "tokens": row.get("tokens"),
            "failure": row.get("failure"),
        })

    q_override = entry.get("quality_passed_override")
    quality_summary = {
        "passed": q_override if q_override is not None else q_passed,
        "raw_passed": q_passed,
        "total": q_total,
        "total_wall_s": _round(q_wall_total, 1) if q_total else None,
        "has_footnote": q_override is not None,
        "tasks": quality_tasks,
    }

    # Long-context 2-hop needles summary
    needles_lane = lanes.get("needles")
    needles_summary = None
    if isinstance(needles_lane, dict) and needles_lane:
        depths_out = {}
        depths_run = 0
        depths_total = 0
        for depth_key, row in (needles_lane.get("depths") or {}).items():
            depths_total += 1
            if "skip" in row:
                depths_out[str(depth_key)] = {"skip": row["skip"]}
            else:
                depths_run += 1
                depths_out[str(depth_key)] = {
                    "passed": int(row.get("passed", 0)),
                    "total": int(row.get("total", 0)),
                    "prompt_tokens_median": row.get("prompt_tokens_median"),
                    "wall_s": _round(row.get("wall_s"), 2),
                }
        needles_summary = {
            "passed": int(needles_lane.get("passed", 0)),
            "total": int(needles_lane.get("total", 0)),
            "pass_rate": _round(needles_lane.get("pass_rate"), 4),
            "depths_run": depths_run,
            "depths_total": depths_total or 4,
            "wall_s": _round(needles_lane.get("wall_s"), 2),
            "depths": depths_out,
        }

    # Prompt-logprob distribution fidelity summary
    fid_lane = lanes.get("fidelity")
    fidelity_summary = None
    if isinstance(fid_lane, dict) and fid_lane:
        if fid_lane.get("supported"):
            short = fid_lane.get("short") or {}
            long32 = fid_lane.get("long_32k") or {}
            overall = fid_lane.get("overall") or {}
            if "mean_nll" in long32:
                long_status = "verified"
                long_note = None
            elif "skip" in long32:
                long_status = "skipped"
                long_note = str(long32["skip"])
            elif "error" in long32:
                long_status = "capped"
                long_note = str(long32["error"])
            else:
                long_status = "unsupported"
                long_note = None
            fidelity_summary = {
                "supported": True,
                "api_mode": fid_lane.get("api_mode"),
                "corpus_sha256": str(fid_lane.get("corpus_sha256", ""))[:12],
                "short_nll": _round(short.get("mean_nll"), 4),
                "short_ppl": _round(short.get("ppl"), 4),
                "short_tokens": short.get("scored_tokens"),
                "short_non_finite": int(short.get("non_finite", 0)),
                "short_delta_nll": None,
                "long_32k_status": long_status,
                "long_32k_note": long_note,
                "long_32k_nll": _round(long32.get("mean_nll"), 4),
                "long_32k_ppl": _round(long32.get("ppl"), 4),
                "long_32k_tokens": long32.get("scored_tokens"),
                "long_32k_non_finite": int(long32.get("non_finite", 0)),
                "long_32k_delta_nll": None,
                "overall_nll": _round(overall.get("mean_nll"), 4),
                "overall_ppl": _round(overall.get("ppl"), 4),
                "non_finite": int(overall.get("non_finite", 0)),
                "wall_s": _round(overall.get("wall_s"), 2),
            }
        else:
            fidelity_summary = {
                "supported": False,
                "reason": fid_lane.get("reason", "unsupported"),
                "corpus_sha256": str(fid_lane.get("corpus_sha256", ""))[:12],
                "short_nll": None,
                "short_delta_nll": None,
                "long_32k_status": "unsupported",
                "long_32k_note": fid_lane.get("reason", "unsupported"),
                "long_32k_nll": None,
                "long_32k_delta_nll": None,
                "overall_nll": None,
                "non_finite": 0,
            }

    # Concurrency summary
    conc_lane = lanes.get("concurrency", {})
    concurrency = {}
    for level_key, row in conc_lane.items():
        concurrency[str(level_key)] = {
            "aggregate_tokens_s": _round(row.get("aggregate_tokens_s"), 2),
            "stream_tokens_s": _round(row.get("stream_tokens_s"), 2),
            "stream_ttft_s": _round(row.get("stream_ttft_s"), 2),
        }

    metrics = {
        "decode": decode,
        "gates_passed": gates_passed,
        "gates_total": gates_total,
        "prefill": prefill,
        "cold_cache_verified": any_prefill and cold_cache_verified_all,
        "c4": c4_summary,
        "quality": quality_summary,
        "needles": needles_summary,
        "fidelity": fidelity_summary,
        "concurrency": concurrency,
    }

    compiled = {
        "id": entry["id"],
        "date": entry["date"],
        "model_family": entry["model_family"],
        "model_display": entry["model_display"],
        "engine_display": entry["engine_display"],
        "engine_vendor": entry["engine_vendor"],
        "engine_tag": entry.get("engine_tag", ""),
        "hardware_short": entry["hardware_short"],
        "hardware_group": entry["hardware_group"],
        "tp_tier": entry.get("tp_tier", "tp1-128gb"),
        "tp_tier_label": entry.get("tp_tier_label", "TP=1 · 128 GB Class"),
        "min_memory_gb": entry.get("min_memory_gb", 64),
        "memory_range": entry.get("memory_range", ""),
        "precision_short": entry["precision_short"],
        "fidelity": entry["fidelity"],
        "fidelity_label": entry.get("fidelity_label", ""),
        "provenance": entry["provenance"],
        "source_url": entry.get("source_url", ""),
        "card_url": entry.get("card_url", ""),
        "notes": entry.get("notes", ""),
        "quality_note": entry.get("quality_note", ""),
        "suite": str(result.get("suite", ""))[:12],
        "v2_backfill": result.get("v2_backfill"),
        "comparison_id": result.get("comparison_id", ""),
        "effort": result.get("effort", "low"),
        "portable": bool(result.get("portable", False)),
        "context_limit": appliance.get("context_limit"),
        "errors": result.get("errors", {}),
        "appliance": appliance,
        "composite": None,
        "metrics": metrics,
    }
    return compiled, errors


def build(check_only=False):
    if not RUNS_DIR.is_dir():
        print(f"Error: {RUNS_DIR} does not exist", file=sys.stderr)
        return 1

    all_errors = []
    runs = []
    for run_dir in sorted(p for p in RUNS_DIR.iterdir() if p.is_dir()):
        compiled, errs = load_and_validate_run(run_dir)
        all_errors.extend(errs)
        if compiled:
            runs.append(compiled)

    if all_errors:
        for err in all_errors:
            print(f"VALIDATION ERROR: {err}", file=sys.stderr)
        return 1

    # Compute per-model_display fidelity NLL anchors from highest-tier official checkpoints
    # (lossless preferred, else calibrated, else all observed finite runs) using their median.
    fidelity_anchors = {}
    by_model = {}
    for r in runs:
        by_model.setdefault(r["model_display"], []).append(r)

    def _pick_anchor(model_runs, field):
        for tier in ("lossless", "calibrated", None):
            vals = []
            for mr in model_runs:
                if tier is not None and mr.get("fidelity") != tier:
                    continue
                fid = mr["metrics"].get("fidelity") or {}
                if fid.get("supported") and fid.get(field) is not None:
                    vals.append(fid[field])
            if vals:
                return _round(median(vals), 4), (tier or "observed")
        return None, None

    for key, model_runs in sorted(by_model.items()):
        s_val, s_tier = _pick_anchor(model_runs, "short_nll")
        l_val, l_tier = _pick_anchor(model_runs, "long_32k_nll")
        if s_val is not None or l_val is not None:
            fidelity_anchors[key] = {
                "short_nll": s_val,
                "short_tier": s_tier,
                "long_32k_nll": l_val,
                "long_32k_tier": l_tier,
            }

    for r in runs:
        anc = fidelity_anchors.get(r["model_display"], {})
        fid = r["metrics"].get("fidelity")
        if fid and fid.get("supported"):
            if fid.get("short_nll") is not None and anc.get("short_nll") is not None:
                fid["short_delta_nll"] = _round(fid["short_nll"] - anc["short_nll"], 4)
            if fid.get("long_32k_nll") is not None and anc.get("long_32k_nll") is not None:
                fid["long_32k_delta_nll"] = _round(fid["long_32k_nll"] - anc["long_32k_nll"], 4)
        r["composite"] = compute_composite(r["metrics"], fidelity_anchor=anc)

    runs.sort(key=lambda r: (-r["composite"]["total"], r["id"]))

    families = sorted({r["model_family"] for r in runs})
    hardware_groups = sorted({r["hardware_group"] for r in runs})
    tier_lookup = {}
    for r in runs:
        t = r["tp_tier"]
        if t not in tier_lookup:
            tier_lookup[t] = {
                "id": t,
                "label": r["tp_tier_label"],
                "min_memory_gb": r["min_memory_gb"],
            }
        else:
            tier_lookup[t]["min_memory_gb"] = min(tier_lookup[t]["min_memory_gb"], r["min_memory_gb"])
    tiers = sorted(tier_lookup.values(), key=lambda x: (-x["min_memory_gb"], x["id"]))

    payload = {
        "schema_version": 4,
        "protocol_version": json.loads((ROOT / "protocol.json").read_text())["version"],
        "scoring_weights": SCORING_WEIGHTS,
        "fidelity_anchors": fidelity_anchors,
        "run_count": len(runs),
        "tiers": tiers,
        "model_families": families,
        "hardware_groups": hardware_groups,
        "runs": runs,
    }

    if not check_only:
        OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
        OUT_PATH.write_text(json.dumps(payload, indent=2) + "\n")
        print(f"Wrote {len(runs)} runs to {OUT_PATH.relative_to(ROOT)}")
    else:
        print(f"Validated {len(runs)} runs cleanly.")
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Validate only without writing output")
    args = parser.parse_args()
    return build(check_only=args.check)


if __name__ == "__main__":
    sys.exit(main())
