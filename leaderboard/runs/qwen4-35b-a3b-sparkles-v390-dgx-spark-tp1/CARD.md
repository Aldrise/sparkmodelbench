# qwen4-35b-a3b · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles v3.9.0 (2a78f0e040358d55afb6fd6b6c62fc83ab9be703, Qwen4 Sprint 29-31 + 8-Lane BPE)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `82e80022f787`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 6.90 | 973 |
| node-idempotency | True | True | 30.20 | 4920 |
| go-worker-pool | True | True | 63.10 | 5052 |
| go-transfer-ledger | True | True | 88.40 | 8832 |
| statement-redact | False | True | 30.60 | 3845 |
| stock-transfer | True | True | 2.50 | 312 |
| payment-recovery | True | True | 6.00 | 788 |
| ticket-routing | True | True | 2.10 | 217 |
| evidence-revisions | True | True | 2.30 | 257 |
| multilingual-evidence | True | True | 2.40 | 308 |
| long-context-retrieval | True | True | 2.70 | 95 |
| security-boundary | False | True | 9.70 | 1194 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32533 | 3.76 | 0 | 6.72 |
| Long 32K doc | 31,466 | 0.62011 | 1.86 | 0 | 5.16 |
| Overall | 55,671 | 0.92673 | 2.53 | 0 | 11.88 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 183.71 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 13.36 |
| 32768 | 38,153 | 6/6 | 25.22 |
| 65536 | 76,233 | 6/6 | 49.70 |
| 131072 | 144,573 | 6/6 | 95.43 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 206.79 | 25.68 | 5457 | 5/5 |
| prose | 123.33 | 12.50 | 1536 | 5/5 |
| structured | 320.50 | 2.61 | 797 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 155.63 | 170.75 | 0.12 |
| 2 | 233.16 | 125.21 | 0.13 |
| 4 | 331.81 | 89.76 | 0.16 |
| 8 | 427.13 | 56.64 | 0.21 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 14.84 | 2.77, 3.80, 4.87, 5.09 | 0.67 | True |
| 1 | 14.26 | 2.70, 3.73, 4.77, 4.99 | 0.65 | True |
| 2 | 14.29 | 2.70, 3.73, 4.77, 5.00 | 0.66 | True |
| 3 | 14.39 | 2.71, 3.73, 4.79, 5.02 | 0.67 | True |

Median measured wall time **14.29 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.84 | 9,715.46 | 0.02 | 467,740.09 | zero cached tokens reported |
| 32768 | 3.37 | 9,738.62 | 0.02 | 1,397,594.47 | zero cached tokens reported |
| 65536 | 6.93 | 9,455.62 | 0.03 | 2,414,649.42 | zero cached tokens reported |
| 131072 | 14.06 | 9,319.20 | 0.04 | 2,912,387.51 | zero cached tokens reported |
| 262144 | 28.44 | 9,217.58 | 0.07 | 3,778,325.48 | zero cached tokens reported |
