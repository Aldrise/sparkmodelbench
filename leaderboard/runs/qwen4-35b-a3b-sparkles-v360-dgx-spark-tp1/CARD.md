# qwen4-35b-a3b · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles v3.6.0 (7e3e31322139097b26e4a5a12b81c48b375d2686, Qwen4 Sprint 28 + 28.1)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `a0ecc1c19817`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 11.50 | 1547 |
| node-idempotency | True | True | 30.90 | 5730 |
| go-worker-pool | True | True | 54.70 | 3119 |
| go-transfer-ledger | True | True | 80.30 | 4739 |
| statement-redact | False | False | 62.30 | 8375 |
| stock-transfer | True | True | 3.20 | 375 |
| payment-recovery | True | True | 6.20 | 819 |
| ticket-routing | True | True | 2.10 | 206 |
| evidence-revisions | True | True | 2.40 | 268 |
| multilingual-evidence | True | True | 2.70 | 354 |
| long-context-retrieval | True | True | 3.10 | 97 |
| security-boundary | False | True | 5.50 | 608 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32637 | 3.77 | 0 | 6.70 |
| Long 32K doc | 31,466 | 0.61639 | 1.85 | 0 | 5.47 |
| Overall | 55,671 | 0.92508 | 2.52 | 0 | 12.17 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 207.07 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 14.50 |
| 32768 | 38,153 | 6/6 | 28.18 |
| 65536 | 76,233 | 6/6 | 56.10 |
| 131072 | 144,573 | 6/6 | 108.29 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 187.86 | 29.97 | 6099 | 5/5 |
| prose | 116.58 | 13.82 | 1587 | 5/5 |
| structured | 291.90 | 2.86 | 798 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 143.09 | 152.49 | 0.12 |
| 2 | 210.63 | 113.76 | 0.13 |
| 4 | 303.58 | 86.14 | 0.16 |
| 8 | 395.66 | 53.23 | 0.21 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 15.51 | 3.03, 4.24, 5.47, 5.82 | 0.72 | True |
| 1 | 15.34 | 2.96, 4.15, 5.38, 5.71 | 0.71 | True |
| 2 | 14.87 | 2.97, 4.14, 5.38, 5.72 | 0.73 | True |
| 3 | 14.68 | 2.95, 4.13, 5.36, 5.70 | 0.72 | True |

Median measured wall time **14.87 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.90 | 9,095.73 | 0.02 | 457,551.39 | zero cached tokens reported |
| 32768 | 3.72 | 8,812.81 | 0.02 | 1,458,494.68 | zero cached tokens reported |
| 65536 | 7.65 | 8,564.12 | 0.03 | 2,110,184.50 | zero cached tokens reported |
| 131072 | 15.67 | 8,363.97 | 0.04 | 2,965,362.77 | zero cached tokens reported |
| 262144 | 32.31 | 8,112.49 | 0.07 | 3,788,317.58 | zero cached tokens reported |
