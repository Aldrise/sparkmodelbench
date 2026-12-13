# Qwen/Qwen4-35B-A3B · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · vLLM (vllm/vllm-openai:qwen4-arm64-cu132) + Lex4 v3 Blackwell SM121a plugin (mma_v21)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `742149be06e4`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 8.60 | 945 |
| node-idempotency | True | True | 9.90 | 1437 |
| go-worker-pool | True | True | 158.60 | 4670 |
| go-transfer-ledger | True | True | 66.20 | 3378 |
| statement-redact | False | True | 24.50 | 2530 |
| stock-transfer | True | True | 3.00 | 290 |
| payment-recovery | True | True | 5.00 | 548 |
| ticket-routing | True | True | 2.00 | 194 |
| evidence-revisions | True | True | 2.80 | 253 |
| multilingual-evidence | True | True | 2.90 | 249 |
| long-context-retrieval | True | True | 3.80 | 96 |
| security-boundary | False | True | 1.30 | 137 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32641 | 3.77 | 0 | 9.51 |
| Long 32K doc | 31,466 | 0.61639 | 1.85 | 0 | 5.96 |
| Overall | 55,671 | 0.92510 | 2.52 | 0 | 15.47 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 109.90 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 6.90 |
| 32768 | 38,153 | 6/6 | 21.60 |
| 65536 | 76,233 | 6/6 | 41.26 |
| 131072 | 144,573 | 6/6 | 40.14 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 197.76 | 16.32 | 3065 | 5/5 |
| prose | 119.55 | 9.89 | 1136 | 5/5 |
| structured | 358.71 | 3.13 | 1099 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 118.70 | 124.66 | 0.11 |
| 2 | 226.68 | 120.53 | 0.15 |
| 4 | 286.36 | 76.22 | 0.18 |
| 8 | 372.21 | 56.10 | 0.32 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 21.18 | 6.65, 8.54, 12.07, 11.35 | 2.77 | True |
| 1 | 15.42 | 4.55, 5.57, 6.45, 5.73 | 1.01 | True |
| 2 | 15.40 | 4.56, 5.58, 6.45, 5.73 | 1.01 | True |
| 3 | 15.50 | 4.58, 5.59, 6.48, 5.76 | 1.01 | True |

Median measured wall time **15.42 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.98 | 8,353.74 | 0.08 | 104,986.61 | zero cached tokens reported |
| 32768 | 3.87 | 8,473.45 | 0.08 | 422,415.02 | zero cached tokens reported |
| 65536 | 7.94 | 8,256.06 | 0.08 | 851,769.54 | zero cached tokens reported |
| 131072 | 16.49 | 7,949.50 | 0.08 | 1,598,848.49 | zero cached tokens reported |
| 262144 | 36.06 | 7,269.87 | 0.09 | 3,058,214.14 | zero cached tokens reported |
