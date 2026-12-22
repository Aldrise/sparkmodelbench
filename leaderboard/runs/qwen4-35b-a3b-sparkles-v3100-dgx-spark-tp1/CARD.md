# qwen4-35b-a3b · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles v3.10.0 (d66560335c00aca25efb3652a7d6ae20d2687521, Qwen4 Sprint 32)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `8efa24774315`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 14.00 | 2068 |
| node-idempotency | True | True | 29.70 | 4898 |
| go-worker-pool | True | True | 59.60 | 6063 |
| go-transfer-ledger | True | True | 91.70 | 14244 |
| statement-redact | False | False | 97.90 | 14494 |
| stock-transfer | True | True | 3.60 | 514 |
| payment-recovery | True | True | 5.20 | 689 |
| ticket-routing | True | True | 2.00 | 211 |
| evidence-revisions | True | True | 2.20 | 264 |
| multilingual-evidence | True | True | 2.40 | 306 |
| long-context-retrieval | True | True | 2.80 | 97 |
| security-boundary | False | True | 5.00 | 637 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32697 | 3.77 | 0 | 6.52 |
| Long 32K doc | 31,466 | 0.61841 | 1.86 | 0 | 5.11 |
| Overall | 55,671 | 0.92648 | 2.53 | 0 | 11.63 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 176.94 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 12.99 |
| 32768 | 38,153 | 6/6 | 24.61 |
| 65536 | 76,233 | 6/6 | 48.00 |
| 131072 | 144,573 | 6/6 | 91.34 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 220.81 | 16.65 | 3654 | 5/5 |
| prose | 133.45 | 11.27 | 1512 | 5/5 |
| structured | 339.56 | 2.47 | 798 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 173.30 | 192.74 | 0.11 |
| 2 | 219.97 | 116.97 | 0.13 |
| 4 | 324.16 | 90.24 | 0.15 |
| 8 | 438.34 | 59.08 | 0.21 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 14.19 | 2.73, 3.72, 4.75, 4.94 | 0.64 | True |
| 1 | 14.03 | 2.65, 3.62, 4.64, 4.83 | 0.64 | True |
| 2 | 14.16 | 2.66, 3.64, 4.65, 4.84 | 0.64 | True |
| 3 | 13.66 | 2.66, 3.63, 4.63, 4.82 | 0.64 | True |

Median measured wall time **14.03 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.82 | 9,932.35 | 0.02 | 508,725.08 | zero cached tokens reported |
| 32768 | 3.26 | 10,047.31 | 0.02 | 1,611,488.15 | zero cached tokens reported |
| 65536 | 6.56 | 9,984.08 | 0.03 | 2,402,081.88 | zero cached tokens reported |
| 131072 | 13.34 | 9,827.73 | 0.04 | 3,475,604.58 | zero cached tokens reported |
| 262144 | 27.23 | 9,625.49 | 0.06 | 4,214,669.28 | zero cached tokens reported |
