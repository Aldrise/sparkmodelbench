# qwen4-35b-a3b · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles v3.1.0 (d1f2b02d0d83683e9bfee3380a93c027daa47c0f, Qwen4 Sprint 25)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `afc6d6c4f4b0`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 7.20 | 922 |
| node-idempotency | True | True | 15.60 | 2363 |
| go-worker-pool | True | True | 43.20 | 2723 |
| go-transfer-ledger | True | True | 59.80 | 3979 |
| statement-redact | False | False | 91.40 | 11388 |
| stock-transfer | True | True | 3.10 | 359 |
| payment-recovery | True | True | 6.10 | 727 |
| ticket-routing | True | True | 2.10 | 180 |
| evidence-revisions | True | True | 2.60 | 286 |
| multilingual-evidence | True | True | 2.80 | 306 |
| long-context-retrieval | True | True | 3.20 | 78 |
| security-boundary | False | True | 7.00 | 745 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32284 | 3.75 | 0 | 6.65 |
| Long 32K doc | 31,466 | 0.61691 | 1.85 | 0 | 5.92 |
| Overall | 55,671 | 0.92384 | 2.52 | 0 | 12.57 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 236.16 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 16.52 |
| 32768 | 38,153 | 6/6 | 32.09 |
| 65536 | 76,233 | 6/6 | 64.09 |
| 131072 | 144,573 | 6/6 | 123.46 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 178.38 | 27.38 | 4849 | 4/5 |
| prose | 112.58 | 17.36 | 1968 | 5/5 |
| structured | 294.49 | 3.83 | 1099 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 153.73 | 169.03 | 0.12 |
| 2 | 213.22 | 113.09 | 0.13 |
| 4 | 280.78 | 83.83 | 0.16 |
| 8 | 384.67 | 51.69 | 0.21 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 16.78 | 3.19, 4.71, 7.97, 5.24 | 0.81 | True |
| 1 | 17.06 | 3.15, 4.62, 7.86, 5.14 | 0.81 | True |
| 2 | 16.96 | 3.16, 4.64, 7.85, 5.13 | 0.80 | True |
| 3 | 18.07 | 3.17, 4.63, 7.87, 5.14 | 0.81 | True |

Median measured wall time **17.06 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.04 | 7,888.22 | 0.03 | 318,668.07 | zero cached tokens reported |
| 32768 | 4.27 | 7,674.12 | 0.03 | 1,130,515.78 | zero cached tokens reported |
| 65536 | 8.73 | 7,506.78 | 0.04 | 1,715,422.47 | zero cached tokens reported |
| 131072 | 17.79 | 7,367.07 | 0.05 | 2,562,051.64 | zero cached tokens reported |
| 262144 | 36.46 | 7,190.73 | 0.08 | 3,437,773.76 | zero cached tokens reported |
