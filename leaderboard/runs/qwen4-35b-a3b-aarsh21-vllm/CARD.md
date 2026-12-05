# qwen4 · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · vLLM + SM121 NVFP4 QSA kernels (aarsh21/Qwen4-35B-A3B-DGX-Spark @ c960d92)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `093ce78e703b`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 17.10 | 854 |
| node-idempotency | True | True | 36.70 | 1943 |
| go-worker-pool | False | True | 76.20 | 2740 |
| go-transfer-ledger | False | True | 63.30 | 2078 |
| statement-redact | False | True | 40.40 | 1825 |
| stock-transfer | True | True | 7.70 | 383 |
| payment-recovery | True | True | 19.10 | 956 |
| ticket-routing | True | True | 3.60 | 162 |
| evidence-revisions | True | True | 4.30 | 219 |
| multilingual-evidence | True | True | 4.80 | 242 |
| long-context-retrieval | True | True | 5.40 | 96 |
| security-boundary | False | True | 23.50 | 1074 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32563 | 3.76 | 0 | 7.57 |
| Long 32K doc | 31,466 | 0.62290 | 1.86 | 0 | 6.95 |
| Overall | 55,671 | 0.92844 | 2.53 | 0 | 14.52 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 133.20 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 13.69 |
| 32768 | 38,153 | 6/6 | 20.68 |
| 65536 | 76,233 | 6/6 | 34.89 |
| 131072 | 144,573 | 6/6 | 63.94 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 57.01 | 56.38 | 3228 | 5/5 |
| prose | 43.99 | 38.73 | 1699 | 5/5 |
| structured | 58.00 | 16.46 | 938 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 52.25 | 53.48 | 0.15 |
| 2 | 85.53 | 45.31 | 0.15 |
| 4 | 150.11 | 41.99 | 0.23 |
| 8 | 254.71 | 36.18 | 0.35 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 25.21 | 4.65, 7.81, 9.67, 11.55 | 1.44 | True |
| 1 | 25.73 | 4.65, 7.79, 9.66, 11.51 | 1.44 | True |
| 2 | 25.40 | 4.65, 7.81, 9.68, 11.54 | 1.44 | True |
| 3 | 27.24 | 4.61, 7.76, 9.63, 11.49 | 1.45 | True |

Median measured wall time **25.73 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.31 | 6,273.65 | 0.33 | 24,672.47 | zero cached tokens reported |
| 32768 | 6.18 | 5,303.30 | 0.08 | 419,269.40 | zero cached tokens reported |
| 65536 | 12.44 | 5,268.22 | 0.10 | 689,809.06 | zero cached tokens reported |
| 131072 | 25.52 | 5,135.89 | 0.14 | 936,422.55 | zero cached tokens reported |

Outside the declared context limit including output reserve: 262144.
