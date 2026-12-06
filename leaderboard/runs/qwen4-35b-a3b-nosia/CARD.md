# Qwen4-35B-A3B-FP8 · SparkModelBench

1 x NVIDIA DGX Spark, NVIDIA GB10 Grace Blackwell, 128 GiB unified LPDDR5X · TensorFold Native 1.2.7 (CUDA), upstream 93a2e93ecebff8aa52b88e58c5dd222516e69c5f with the dflash2-1m patch set ea20e03d165d

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `889ae440f216`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 8.50 | 976 |
| node-idempotency | True | True | 21.90 | 2898 |
| go-worker-pool | True | True | 40.60 | 1923 |
| go-transfer-ledger | True | True | 60.20 | 3451 |
| statement-redact | False | True | 37.80 | 3572 |
| stock-transfer | True | True | 4.50 | 443 |
| payment-recovery | True | True | 5.10 | 561 |
| ticket-routing | True | True | 2.40 | 202 |
| evidence-revisions | True | True | 2.60 | 285 |
| multilingual-evidence | True | True | 2.80 | 302 |
| long-context-retrieval | True | True | 5.00 | 97 |
| security-boundary | False | True | 10.00 | 965 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.33183 | 3.79 | 0 | 12.78 |
| Long 32K doc | 31,466 | 0.62440 | 1.87 | 0 | 11.42 |
| Overall | 55,671 | 0.93198 | 2.54 | 0 | 24.20 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 330.74 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 19.58 |
| 32768 | 38,153 | 6/6 | 30.50 |
| 65536 | 76,233 | 6/6 | 85.15 |
| 131072 | 144,573 | 6/6 | 195.51 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 178.74 | 17.23 | 3060 | 5/5 |
| prose | 95.94 | 12.72 | 1211 | 5/5 |
| structured | 281.15 | 2.90 | 797 | 5/5 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 28.35 | 4.16, 7.23, 15.45, 19.33 | 4.13 | True |
| 1 | 28.39 | 3.86, 6.94, 14.97, 18.91 | 4.14 | True |
| 2 | 28.49 | 3.88, 6.91, 14.78, 19.10 | 4.08 | True |
| 3 | 28.40 | 3.92, 7.00, 15.12, 19.29 | 4.12 | True |

Median measured wall time **28.40 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.70 | 4,812.74 | 1.84 | 4,457.67 | zero cached tokens reported |
| 32768 | 6.91 | 4,744.94 | 7.04 | 4,651.15 | zero cached tokens reported |
| 65536 | 13.94 | 4,699.82 | 14.16 | 4,627.29 | zero cached tokens reported |
| 131072 | 28.49 | 4,600.10 | 28.78 | 4,554.78 | zero cached tokens reported |
| 262144 | 60.11 | 4,360.82 | 60.50 | 4,332.88 | zero cached tokens reported |
