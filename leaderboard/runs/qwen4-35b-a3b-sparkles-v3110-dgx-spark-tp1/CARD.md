# qwen4-35b-a3b · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles v3.11.0 (de8a5cdf338dfbe2539bee4397eb73dfe086d545, Qwen4 Sprint 33)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `24600f7c33cd`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 23.80 | 4320 |
| node-idempotency | True | True | 26.90 | 4669 |
| go-worker-pool | True | True | 57.60 | 3744 |
| go-transfer-ledger | True | True | 99.70 | 11889 |
| statement-redact | False | False | 82.70 | 13214 |
| stock-transfer | True | True | 2.60 | 317 |
| payment-recovery | True | True | 5.00 | 665 |
| ticket-routing | True | True | 1.90 | 186 |
| evidence-revisions | True | True | 2.20 | 264 |
| multilingual-evidence | True | True | 2.60 | 351 |
| long-context-retrieval | True | True | 2.70 | 121 |
| security-boundary | False | True | 5.40 | 678 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32648 | 3.77 | 0 | 6.53 |
| Long 32K doc | 31,466 | 0.61761 | 1.85 | 0 | 4.98 |
| Overall | 55,671 | 0.92582 | 2.52 | 0 | 11.51 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 169.92 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 12.54 |
| 32768 | 38,153 | 6/6 | 23.63 |
| 65536 | 76,233 | 6/6 | 46.04 |
| 131072 | 144,573 | 6/6 | 87.71 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 210.61 | 28.30 | 5947 | 5/5 |
| prose | 136.20 | 12.59 | 1705 | 5/5 |
| structured | 333.95 | 1.80 | 561 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 171.64 | 189.15 | 0.11 |
| 2 | 228.11 | 131.24 | 0.13 |
| 4 | 336.24 | 93.81 | 0.16 |
| 8 | 445.90 | 59.87 | 0.21 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 13.43 | 2.62, 3.53, 4.48, 4.63 | 0.61 | True |
| 1 | 13.82 | 2.55, 3.44, 4.37, 4.53 | 0.61 | True |
| 2 | 14.18 | 2.61, 3.53, 4.50, 4.64 | 0.61 | True |
| 3 | 14.27 | 2.60, 3.54, 4.52, 4.69 | 0.64 | True |

Median measured wall time **14.18 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.79 | 10,418.26 | 0.02 | 489,045.43 | zero cached tokens reported |
| 32768 | 3.14 | 10,442.81 | 0.02 | 1,435,933.39 | zero cached tokens reported |
| 65536 | 6.37 | 10,297.02 | 0.03 | 2,302,497.98 | zero cached tokens reported |
| 131072 | 12.79 | 10,243.99 | 0.04 | 3,157,068.19 | zero cached tokens reported |
| 262144 | 26.15 | 10,024.04 | 0.07 | 3,776,311.62 | zero cached tokens reported |
