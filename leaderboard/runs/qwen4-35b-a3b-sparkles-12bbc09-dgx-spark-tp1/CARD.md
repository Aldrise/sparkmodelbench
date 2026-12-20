# qwen4-35b-a3b · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles 12bbc099d79e4b1f67c723e06dc72a1c8ee7b308 (v2.1.0, Qwen4 Sprint 24)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `eea6c278c819`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 9.10 | 1078 |
| node-idempotency | True | True | 19.70 | 2916 |
| go-worker-pool | True | True | 53.30 | 3829 |
| go-transfer-ledger | True | False | 43.60 | 4389 |
| statement-redact | False | False | 65.40 | 8374 |
| stock-transfer | True | True | 3.40 | 378 |
| payment-recovery | True | True | 6.00 | 706 |
| ticket-routing | True | True | 2.50 | 228 |
| evidence-revisions | True | True | 2.50 | 267 |
| multilingual-evidence | True | True | 3.20 | 400 |
| long-context-retrieval | True | True | 3.30 | 97 |
| security-boundary | False | True | 5.90 | 616 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32222 | 3.75 | 0 | 6.79 |
| Long 32K doc | 31,466 | 0.61685 | 1.85 | 0 | 6.00 |
| Overall | 55,671 | 0.92354 | 2.52 | 0 | 12.79 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 238.63 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 16.69 |
| 32768 | 38,153 | 6/6 | 32.49 |
| 65536 | 76,233 | 6/6 | 64.83 |
| 131072 | 144,573 | 6/6 | 124.62 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 178.38 | 42.72 | 8192 | 2/5 |
| prose | 115.28 | 14.40 | 1600 | 5/5 |
| structured | 295.51 | 3.83 | 1099 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 150.32 | 161.08 | 0.12 |
| 2 | 186.73 | 100.90 | 0.14 |
| 4 | 273.42 | 77.20 | 0.16 |
| 8 | 373.21 | 50.80 | 0.22 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 18.04 | 3.25, 4.79, 8.10, 5.35 | 0.82 | True |
| 1 | 17.52 | 3.19, 4.71, 8.01, 5.28 | 0.81 | True |
| 2 | 17.36 | 3.20, 4.70, 7.97, 5.23 | 0.81 | True |
| 3 | 17.34 | 3.21, 4.70, 7.98, 5.24 | 0.82 | True |

Median measured wall time **17.36 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.04 | 7,861.92 | 0.03 | 316,537.87 | zero cached tokens reported |
| 32768 | 4.31 | 7,604.10 | 0.03 | 1,054,684.73 | zero cached tokens reported |
| 65536 | 8.80 | 7,446.30 | 0.04 | 1,713,449.07 | zero cached tokens reported |
| 131072 | 17.98 | 7,291.73 | 0.05 | 2,515,729.06 | zero cached tokens reported |
| 262144 | 36.72 | 7,138.14 | 0.08 | 3,375,838.67 | zero cached tokens reported |
