# daisyrose-27b-atlas · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB unified memory) · SparkQwen v0.8.0 (2a6f1f737ac45ca5f6c4aec4291a880ef9278dc9), Atlas 2e74e94e66412083405a3c23efed3300168863ff

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `daisyrose-27b-single-spark-v2` · suite `162622cc634d`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 50.80 | 2374 |
| node-idempotency | True | True | 51.50 | 3122 |
| go-worker-pool | True | True | 202.20 | 7524 |
| go-transfer-ledger | True | True | 174.90 | 7229 |
| statement-redact | False | False | 301.60 | 18025 |
| stock-transfer | True | True | 12.60 | 526 |
| payment-recovery | True | True | 21.60 | 906 |
| ticket-routing | True | True | 12.10 | 473 |
| evidence-revisions | True | True | 12.30 | 513 |
| multilingual-evidence | True | True | 13.70 | 711 |
| long-context-retrieval | True | True | 17.00 | 347 |
| security-boundary | True | True | 31.20 | 1139 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.36995 | 3.94 | 0 | 42.74 |
| Long 32K doc | 31,466 | 0.62948 | 1.88 | 0 | 48.17 |
| Overall | 55,671 | 0.95142 | 2.59 | 0 | 90.91 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 660.04 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,131 | 6/6 | 41.55 |
| 32768 | 38,171 | 6/6 | 76.65 |
| 65536 | 76,251 | 6/6 | 170.39 |
| 131072 | 144,591 | 6/6 | 371.45 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 68.95 | 35.93 | 2519 | 5/5 |
| prose | 31.27 | 47.38 | 1479 | 5/5 |
| structured | 90.11 | 11.22 | 989 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 43.15 | 45.03 | 0.27 |
| 2 | 67.98 | 36.20 | 0.40 |
| 4 | 111.75 | 30.55 | 0.66 |
| 8 | 153.09 | 22.07 | 1.18 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 65.57 | 10.71, 31.70, 41.89, 18.63 | 2.52 | True |
| 1 | 64.49 | 10.71, 31.73, 41.91, 18.66 | 2.52 | True |
| 2 | 64.57 | 10.71, 31.69, 41.86, 18.64 | 2.52 | True |
| 3 | 65.59 | 10.72, 31.70, 41.85, 18.66 | 2.51 | True |

Median measured wall time **64.57 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 4.45 | 1,840.32 | 0.12 | 66,432.57 | zero cached tokens reported |
| 32768 | 20.12 | 1,628.34 | 0.17 | 190,699.00 | zero cached tokens reported |
| 65536 | 46.17 | 1,419.53 | 0.24 | 270,949.87 | zero cached tokens reported |
| 131072 | 118.67 | 1,104.52 | 0.38 | 346,146.94 | zero cached tokens reported |

Outside the declared context limit including output reserve: 262144.
