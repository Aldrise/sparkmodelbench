# qwen4-35b-a3b-fp8-mtp-aeea6b313e3c · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · Vade v0.3.0 (Default)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `a90736ba4bec`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 10.10 | 867 |
| node-idempotency | True | True | 22.60 | 2230 |
| go-worker-pool | False | True | 53.20 | 2711 |
| go-transfer-ledger | True | True | 99.20 | 5502 |
| statement-redact | False | True | 145.50 | 11884 |
| stock-transfer | True | True | 4.80 | 361 |
| payment-recovery | True | True | 9.00 | 777 |
| ticket-routing | True | True | 3.70 | 252 |
| evidence-revisions | True | True | 3.50 | 289 |
| multilingual-evidence | True | True | 4.50 | 399 |
| long-context-retrieval | True | True | 6.30 | 141 |
| security-boundary | False | True | 12.40 | 898 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.31648 | 3.73 | 0 | 30.08 |
| Long 32K doc | 31,466 | 0.60830 | 1.84 | 0 | 30.53 |
| Overall | 55,671 | 0.91621 | 2.50 | 0 | 60.61 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 156.87 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 11.46 |
| 32768 | 38,153 | 6/6 | 23.16 |
| 65536 | 76,233 | 6/6 | 44.85 |
| 131072 | 144,573 | 6/6 | 77.40 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 112.49 | 54.91 | 6159 | 5/5 |
| prose | 68.27 | 27.81 | 1865 | 5/5 |
| structured | 158.79 | 6.42 | 997 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 90.97 | 96.31 | 0.17 |
| 2 | 115.95 | 61.73 | 0.21 |
| 4 | 160.42 | 45.80 | 0.29 |
| 8 | 263.04 | 36.34 | 0.50 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 29.08 | 4.23, 13.22, 13.66, 14.11 | 1.46 | True |
| 1 | 29.31 | 4.11, 13.06, 13.49, 13.94 | 1.46 | True |
| 2 | 29.15 | 4.17, 13.11, 13.54, 13.98 | 1.45 | True |
| 3 | 28.62 | 4.13, 13.05, 13.48, 13.92 | 1.45 | True |

Median measured wall time **29.15 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.80 | 4,550.04 | 0.00 | 2,985,422.74 | zero cached tokens reported |
| 32768 | 7.23 | 4,529.57 | 0.01 | 6,047,988.19 | zero cached tokens reported |
| 65536 | 14.63 | 4,480.30 | 0.01 | 7,602,784.22 | zero cached tokens reported |
| 131072 | 30.20 | 4,340.79 | 0.04 | 3,236,905.14 | zero cached tokens reported |
| 262144 | 65.01 | 4,032.62 | 0.13 | 2,004,756.77 | zero cached tokens reported |
