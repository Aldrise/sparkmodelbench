# qwen4-35b-a3b · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles v3.12.0 (fcdcfad0dd33adc976c67c6a86f4d55656d14b33, Qwen4 Sprint 34)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `1befac1f852e`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 6.60 | 931 |
| node-idempotency | True | True | 25.50 | 4481 |
| go-worker-pool | True | True | 54.50 | 3757 |
| go-transfer-ledger | True | True | 39.60 | 2545 |
| statement-redact | False | False | 50.40 | 8375 |
| stock-transfer | True | True | 2.90 | 378 |
| payment-recovery | True | True | 4.50 | 605 |
| ticket-routing | True | True | 2.00 | 219 |
| evidence-revisions | True | True | 2.20 | 271 |
| multilingual-evidence | True | True | 2.30 | 294 |
| long-context-retrieval | True | True | 2.70 | 100 |
| security-boundary | False | True | 4.50 | 566 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32688 | 3.77 | 0 | 6.57 |
| Long 32K doc | 31,466 | 0.61973 | 1.86 | 0 | 5.08 |
| Overall | 55,671 | 0.92719 | 2.53 | 0 | 11.65 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 163.44 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 12.18 |
| 32768 | 38,153 | 6/6 | 22.82 |
| 65536 | 76,233 | 6/6 | 44.34 |
| 131072 | 144,573 | 6/6 | 84.10 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 223.60 | 19.84 | 4547 | 5/5 |
| prose | 135.19 | 13.45 | 1792 | 5/5 |
| structured | 343.67 | 2.45 | 797 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 167.08 | 184.65 | 0.11 |
| 2 | 228.62 | 124.91 | 0.13 |
| 4 | 338.44 | 98.50 | 0.15 |
| 8 | 439.04 | 59.54 | 0.21 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 13.84 | 2.58, 3.52, 4.47, 4.64 | 0.62 | True |
| 1 | 13.61 | 2.52, 3.42, 4.38, 4.54 | 0.62 | True |
| 2 | 13.04 | 2.50, 3.43, 4.38, 4.54 | 0.63 | True |
| 3 | 12.93 | 2.51, 3.43, 4.36, 4.53 | 0.62 | True |

Median measured wall time **13.04 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.77 | 10,623.48 | 0.02 | 489,249.88 | zero cached tokens reported |
| 32768 | 3.11 | 10,521.18 | 0.02 | 1,552,912.18 | zero cached tokens reported |
| 65536 | 6.16 | 10,639.23 | 0.03 | 2,229,267.30 | zero cached tokens reported |
| 131072 | 12.27 | 10,685.27 | 0.04 | 3,323,663.66 | zero cached tokens reported |
| 262144 | 25.05 | 10,463.88 | 0.07 | 3,755,268.10 | zero cached tokens reported |
