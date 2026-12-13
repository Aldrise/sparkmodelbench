<p align="center">
  <a href="https://enntity.github.io/sparkmodelbench/">
    <img src="docs/assets/banner.png" alt="SparkModelBench · Enntity Labs Inference Benchmark &amp; Leaderboard" width="100%">
  </a>
</p>

# SparkModelBench

**[View the Public Leaderboard →](https://enntity.github.io/sparkmodelbench/)** · [What do the precision tags mean?](#serving-precision) · [How is quality scored?](#reading-quality-and-prompt-nll)

**SparkModelBench runs Alex Ellis’s RigMark and RigMark Quality with the settings we use to compare Spark inference servers.** Alex Ellis and OpenFaaS Ltd publish both projects under the MIT license. The serving prompts, decode and prefill measurements, quality tasks, tools, graders and upstream receipts come from their work. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality)

**Enntity adds three default lanes** on top of RigMark: (1) the staggered four-request field guide from SparkGLM (four long requests arriving one second apart so we can observe the effect of arriving prefills on streams already in flight), (2) prompt negative log-likelihood (`fidelity`, teacher-forced NLL over a frozen 46-chunk short mix plus a contiguous 32K-token codebase document), and (3) seeded multi-depth 2-hop long-context retrieval (`needles`, 24 queries across 16K–128K). The rest of this repository pins the upstream tools, selects parameters and prints their results together. [RigMark concurrency protocol](https://github.com/alexellis/rigmark/blob/946394fa/PROTOCOL.md#concurrency) · [Original SparkGLM scenario](https://github.com/Enntity/sparkglm/blob/b83e250/bench/four_stream_video.py)

## What runs

| Source | Settings and measurements |
|---|---|
| RigMark, protocol 1.3.0 | Five code, prose and structured-output samples each. 8,192-token cap, temperature zero, low reasoning effort by default. Record decode tok/s, time to last output and completion gates. |
| RigMark prefill | Its exact token-ID workload at 8K, 32K, 64K, 128K and 256K, three first/immediate-replay pairs per depth. Include the eight-token output reserve when checking the context limit. |
| RigMark Quality ([PR #8](https://github.com/alexellis/rigmark-quality/pull/8)) | All 12 self-contained tasks (`python-expiry`, `node-idempotency`, `go-worker-pool`, `go-transfer-ledger`, `statement-redact`, `stock-transfer`, `payment-recovery`, `ticket-routing`, `evidence-revisions`, `multilingual-evidence`, `long-context-retrieval`, `security-boundary`). Each gets a 300-second agent budget and an 8,192-token cap per response. Report checks, conversation finish, seconds and output tokens across turns. Grading time is included in elapsed seconds. Temporarily pinned to `Enntity/rigmark-quality` while [upstream PR #8](https://github.com/alexellis/rigmark-quality/pull/8) is open (accepts `ErrMissingAccount` alongside `ErrInvalid` for empty account names in `go-transfer-ledger`). |
| Enntity’s staggered C4 | Four distinct field-guide prompts of approximately 16K tokens arrive at 0, 1, 2 and 3 seconds, each with a 400-token output budget. Discard one warm-up and retain all three measured rounds, including each stream’s actual start, first token and visible stalls. |
| Enntity’s fidelity (`fidelity`) | Teacher-forced prompt NLL over frozen `fidelity_corpus.json`: 46 short code/prose chunks (≤750–850 tokens each, ~24K tokens total, compatible with engines capped at 1,024 prompt-logprob tokens) plus one contiguous ~32K-token codebase document, via `/v1/completions` (`echo=true, logprobs=1` with fallback to `prompt_logprobs=0` and then SGLang `/generate`, skipping the first 32 tokens per prompt). Records `mean_nll`, `ppl`, and `non_finite` counts; marks `supported: false` cleanly if an endpoint omits prompt logprobs. |
| Enntity’s 2-hop needles (`needles`) | Deterministic 2-hop `key -> code -> 8-digit value` retrieval across 16K, 32K, 64K and 128K target depths (2 unique tables × 3 stratified queries per depth = 24 queries total, serial, temperature 0, 2,048-token cap, `reasoning_effort=low`). Grades exact 8-digit match in visible final output only. |

**Optional: RigMark concurrency.** `--lanes ... concurrency` adds RigMark's own concurrency sweep: 1, 2, 4 and 8 code requests released together through a barrier, 256 output tokens each, three rounds per level, at the same effort as the other lanes. It reports aggregate throughput (prefill and scheduling included), per-stream decode and per-stream time to first token, and keeps RigMark's raw rounds in `concurrency.json`. It is RigMark's workload, not an Enntity addition, and it is not in the default suite. Name it on both contenders when you compare.

The upstream checkouts and licenses are pinned in [upstream/rigmark](upstream/rigmark) and [upstream/rigmark-quality](upstream/rigmark-quality). Enntity’s parameter choices are in [protocol.json](protocol.json).

## Run

Python 3.10+, Git and Docker are required for the complete suite.

    git clone --recurse-submodules https://github.com/enntity/sparkmodelbench
    cd sparkmodelbench
    docker build -t rigmark-quality-runtime:0.4 upstream/rigmark-quality/quality_suite
    cp upstream/rigmark/metadata.example.json appliance.json
    # Fill in the appliance metadata before running.
    python3 run.py --base-url http://localhost:8000 --model MODEL --metadata appliance.json --out runs/first

Use the same fresh `--trial` on both contenders, the same comparison ID and the same request controls. Match checkpoint, tokenizer and quantization for engine comparisons. Record hardware, image, speculation, context limit and client placement. Set `OPENAI_API_KEY` for authenticated endpoints. Use a new output directory per run. The `--lanes` option selects individual measurements.

For chat-only endpoints use `--portable --effort default` on both contenders. The report marks RigMark’s exact-depth prefill as skipped when those interfaces are unavailable. Portable C4 permits natural stops and records the actual output counts.

## Read the result

Open `CARD.md` for the combined report. The original RigMark card, JSON and per-task RigMark Quality receipts sit beside it. Retain the raw repetitions and check them from the result directory with `sha256sum -c SHA256SUMS`. A zero cached-token count supports a cold prefill claim; missing cache evidence is labelled unverified. Compare wall time across different tokenizers on tasks both contenders finished correctly, and show the failed tasks alongside them. A nonzero runner exit signals a harness error. Model failures are recorded as outcomes.

## Public leaderboard

The interactive leaderboard at [enntity.github.io/sparkmodelbench](https://enntity.github.io/sparkmodelbench/) is built from unedited `result.json` bundles under `leaderboard/runs/`. To submit a run, add `leaderboard/runs/<slug>/` with [precision metadata](#submitting-and-reviewing-precision) in `entry.json` and `result.json` (plus optional `concurrency.json`), run `python3 leaderboard/build.py --check`, and open a pull request.

## Serving precision

Select a tag on the board to see why it applies, how the run did and the links to its evidence. The **target** is the model that chooses the final words. **KV** is its working memory of earlier text. Using fewer digits for either can save time or memory and sometimes changes the answer. The tag itself has no effect on the score.

**Lossy** means that a conversion or approximation can discard information from the model's native target or its full-precision attention cache. A tag describes where precision changes. It says nothing by itself about how many tasks passed, whether any outputs changed or how large the effect was.

The board shows independent target and KV tags. The same rules apply to Enntity, community submissions, current versions and history. The builder derives the tags from reviewed facts in each `entry.json`.

| Tag | Rule |
|---|---|
| Native | The model creator's native release runs at its specified target precision, with BF16, FP16 or bit-exact KV. Native mixed-precision layers count as shipped. This label makes no claim of bit-identical generation. |
| Reduced target | The served target uses a quantized derivative, a precision-changing overlay or an additional approximation in prefill, verification or decode. Include experts, dense and shared layers, attention projections, recurrent state, routing, indexers and the output head. Count the change whether it happened offline, at load or during inference. |
| Reduced KV | **FP8 alone qualifies.** So do INT8, INT4, NVFP4, BF12 and other lossy target caches, even when only some layers use them. Bit-exact packing of BF16 or FP16 values preserves full precision. |
| Unknown | The serving evidence does not establish a format or target path. Show any known reduction alongside the unknown. A default setting without a resolved dtype is insufficient. |

Use the original model release as the baseline. An unaltered derivative can still differ from that release. For example, Baidu's native mixed ERNIE release and Qwen's native FP8 release retain their original target precision when served unchanged. NVIDIA FP4-Local conversions of GLM and Qwen, Kindling EXLR8, GGUF weight conversions and Enntity GPTQ overlays all count as reduced targets, even when loaded unchanged. A storage container alone establishes no reduction. Calibration describes how a conversion was made. There is no bit-width cutoff or calibration exemption.

- On GLM-5.3-Flash, PlusTen, eugr vLLM and SparkGLM all use FP4-Local and FP8 KV. SparkGLM also uses FP4 KDA and shared-expert decode. All three show both reductions.
- On ERNIE-5.5-Flash, PlusTen and spark-ernie55 both use unchanged Baidu weights and FP8 KV. Both show reduced KV.
- SparkQwen 0.9.2 uses FP8 mHC decode and reduced mHC and QSA prefill. The prefill shadow counts as target computation. The persistent decode cache remains BF16. A verified exact refinement and a draft that the target fully verifies add no reduction of their own.
- Kindling gr8 on Qwen3.8-Flash-Next uses EXLR8 with BF16 target KV in [1.2.0](https://github.com/kindlingai/gr8/blob/v1.2.0/engine/runtime/qw38_step.cuh#L820) and [1.8.0](https://github.com/kindlingai/gr8/blob/v1.8.0/engine/runtime/qw38_step.cuh#L1002). Tessera with the same bit300 manifest uses FP8 KV. The GLM gr8 run uses INT4 KV. Check each measured recipe independently.

### Submitting and reviewing precision

Include these fields in `entry.json` alongside the run metadata. This example describes native mixed weights and FP8 KV.

```json
{
  "precision": {"target": "native", "kv": "fp8"},
  "precision_short": "Baidu FP8 + MXFP4 as shipped · FP8 KV",
  "precision_detail": "Baidu Preview checkpoint unchanged · FP8 KV"
}
```

Use `native`, `reduced` or `unknown` for the target. For KV use `bf16`, `fp16`, `exact`, `fp8`, `int8`, `int4`, `bf12`, `nvfp4`, `other-reduced` or `unknown`. For mixed caches record the reduced component and spell out the mix in the detail. Explain exact packing and any difference between the logprob and generation paths.

At review, compare the model and revision, quantisation, cache dtype and launch settings in the receipt with the pinned recipe or source. Record any correction or resolution of ambiguous metadata in `precision_note` and link the evidence in `precision_source` when public. Preserve the original `result.json`. Run `python3 -m unittest test_protocol.py` and `python3 leaderboard/build.py --check`. Reviewers check the evidence, since validation cannot inspect the running engine.

## Reading quality and prompt NLL

SparkIndex 2.1 keeps the same workloads and weights. Serving precision never selects a scoring reference, determines C4 behavior or adds a penalty.

- **Task outcomes and gates, 25 points.** RigMark Quality artefact checks count for 20 points across 12 tasks. Decode completion gates count for 5. Conversation finish is reported separately. A single run gives one outcome per task.
- **Retrieval, 12 points.** The seeded two-hop queries test exact answers. Multiply the pass fraction by 12 and by the depth-coverage factor `0.85 + 0.15 × fraction of depths run`.
- **Prompt NLL, 8 points.** Score the 46 short chunks and the contiguous long document separately, at 4 points each. Skip the first 32 tokens of each prompt. Divide summed negative log probabilities by the number of scored tokens. Lower mean NLL means the endpoint assigned greater geometric mean probability to the observed tokens. It cannot establish full-distribution agreement, generated quality or which part of the serving stack caused a difference.

For each bucket, use the signed difference `Δ = run NLL − reference NLL` in nats per token, with the published four-decimal inputs. The score is `4 × max(0, 1 − max(0, Δ − 0.015) / 0.120)`, multiplied by the fraction of finite values. The 0.015 tolerance is a scoring choice. Full credit extends through +0.015, and +0.135 or higher earns zero. Lower NLL receives full credit with no bonus. The table shows the largest signed difference available. Open a run to see both buckets.

An unavailable, capped or unreferenced bucket gets the same **1.8/4 allowance** for everyone. This is a scoring convention, never a measurement. Check coverage before comparing totals. Compare short with short. A combined NLL across both buckets is incomparable to a short-only mean. Match tokenizer, special tokens, context, task budget and request settings for a controlled comparison. The server may compute prompt logprobs on a different path from decode.

[The reference manifest](leaderboard/nll_references.json) preserves the published per-model and per-bucket medians at [c3a3aa0](https://github.com/Enntity/sparkmodelbench/tree/c3a3aa002994528b8b03431a00f8edee27a8627c). The previous method selected lossless rows, then calibrated rows, then observed rows. The manifest records the actual contributors, including historical versions. Some references include the run itself or only a single observation. They are historical comparisons, with no independent accuracy guarantee. The builder checks the frozen corpus, prefix skip and source medians. New runs cannot move these values. To add or replace a reference, publish the source run IDs and matching protocol, reproduce the median, and review the score impact separately. C4 uses the same measured cohort as its wall-time comparison. At least half of that cohort must have no visible gap measurement and at least 90% token completion to use the always-thinking formula.

**Grader corrections** require a documented identity error and per-task evidence. The [pinned grader](https://github.com/Enntity/rigmark-quality/blob/452be9d2a9bb19c1085b8048991f6263df9f1b5f/quality_suite/cli.py#L264-L266) rewrites the literal model ID `glm-5.3-flash` to an NVIDIA checkpoint. If every observed ID equals the requested literal ID, reviewers can verify the complete receipts and supply [the checks, turn counts and receipt hashes](leaderboard/runs/glm-kindlingai-gr8-v120/quality_review.json). Only tasks passing every check count. Both raw and reviewed counts stay visible. Empty responses and actual ID mismatches are ineligible.
