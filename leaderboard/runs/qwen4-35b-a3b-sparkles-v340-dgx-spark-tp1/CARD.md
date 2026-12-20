# qwen4-35b-a3b · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles v3.4.0 (e57de3ae3182b15b9690b9fc6d2a7c5aa0a09b7d, Qwen4 Sprint 26 + Sprint 27 Phase 1)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `1e3dfb2950a0`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 16.30 | 2189 |
| node-idempotency | True | True | 34.40 | 6036 |
| go-worker-pool | True | True | 51.40 | 2688 |
| go-transfer-ledger | True | True | 61.40 | 4247 |
| statement-redact | False | False | 84.50 | 10125 |
| stock-transfer | True | True | 3.10 | 350 |
| payment-recovery | True | True | 6.00 | 696 |
| ticket-routing | True | True | 2.10 | 199 |
| evidence-revisions | True | True | 2.70 | 295 |
| multilingual-evidence | True | True | 2.80 | 348 |
| long-context-retrieval | True | True | 3.10 | 94 |
| security-boundary | False | True | 7.10 | 752 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32637 | 3.77 | 0 | 6.71 |
| Long 32K doc | 31,466 | 0.61639 | 1.85 | 0 | 5.52 |
| Overall | 55,671 | 0.92508 | 2.52 | 0 | 12.23 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 209.98 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 14.78 |
| 32768 | 38,153 | 6/6 | 28.65 |
| 65536 | 76,233 | 6/6 | 56.95 |
| 131072 | 144,573 | 6/6 | 109.60 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 188.85 | 30.62 | 5797 | 5/5 |
| prose | 108.37 | 11.97 | 1248 | 5/5 |
| structured | 284.93 | 3.95 | 1099 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 141.44 | 155.52 | 0.13 |
| 2 | 194.79 | 108.18 | 0.15 |
| 4 | 294.45 | 82.58 | 0.18 |
| 8 | 372.50 | 49.65 | 0.24 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 15.67 | 3.08, 4.31, 5.59, 5.95 | 0.73 | True |
| 1 | 16.09 | 2.99, 4.21, 5.49, 5.86 | 0.74 | True |
| 2 | 15.78 | 2.99, 4.23, 5.50, 5.86 | 0.73 | True |
| 3 | 16.29 | 3.00, 4.23, 5.48, 5.84 | 0.73 | True |

Median measured wall time **16.09 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.92 | 8,940.66 | 0.02 | 456,124.72 | zero cached tokens reported |
| 32768 | 3.77 | 8,685.12 | 0.02 | 1,507,683.81 | zero cached tokens reported |
| 65536 | 7.78 | 8,426.32 | 0.03 | 2,266,740.45 | zero cached tokens reported |
| 131072 | 15.91 | 8,237.53 | 0.04 | 3,362,717.43 | zero cached tokens reported |
| 262144 | 32.91 | 7,965.17 | 0.07 | 3,908,163.87 | zero cached tokens reported |
