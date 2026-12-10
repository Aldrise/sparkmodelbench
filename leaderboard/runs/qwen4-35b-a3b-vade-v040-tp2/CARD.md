# qwen4-35b-a3b-fp8 · SparkModelBench

2x NVIDIA DGX Spark (GB10, 128 GB unified each, dual-rail 2x200GbE RoCEv2) · Vade v0.4.0 (58ac4d7)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `v040-live-gb10-2x-qwen4-fp8` · suite `a90736ba4bec`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 8.60 | 867 |
| node-idempotency | True | True | 20.10 | 2230 |
| go-worker-pool | False | True | 50.80 | 2733 |
| go-transfer-ledger | True | True | 91.90 | 5502 |
| statement-redact | False | True | 124.40 | 11884 |
| stock-transfer | True | True | 4.10 | 361 |
| payment-recovery | True | True | 8.10 | 777 |
| ticket-routing | True | True | 3.10 | 252 |
| evidence-revisions | True | True | 3.40 | 289 |
| multilingual-evidence | True | True | 4.10 | 399 |
| long-context-retrieval | True | True | 5.80 | 141 |
| security-boundary | False | True | 9.80 | 898 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.31648 | 3.73 | 0 | 20.97 |
| Long 32K doc | 31,466 | 0.60830 | 1.84 | 0 | 20.48 |
| Overall | 55,671 | 0.91621 | 2.50 | 0 | 41.44 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 140.77 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 10.47 |
| 32768 | 38,153 | 6/6 | 21.08 |
| 65536 | 76,233 | 6/6 | 40.74 |
| 131072 | 144,573 | 6/6 | 68.48 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 126.45 | 47.65 | 5945 | 4/5 |
| prose | 87.08 | 19.28 | 1670 | 5/5 |
| structured | 182.89 | 5.49 | 997 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 107.45 | 112.78 | 0.12 |
| 2 | 155.89 | 83.15 | 0.18 |
| 4 | 217.05 | 61.33 | 0.27 |
| 8 | 299.60 | 41.63 | 0.45 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 33.69 | 4.83, 24.33, 23.34, 22.53 | 0.25 | True |
| 1 | 33.49 | 4.79, 24.25, 23.27, 22.45 | 0.25 | True |
| 2 | 33.50 | 4.78, 24.21, 23.23, 22.41 | 0.26 | True |
| 3 | 33.70 | 4.78, 24.25, 23.28, 22.46 | 0.26 | True |

Median measured wall time **33.50 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.70 | 4,822.00 | 0.00 | 2,150,695.72 | zero cached tokens reported |
| 32768 | 6.81 | 4,811.28 | 0.01 | 5,935,156.67 | zero cached tokens reported |
| 65536 | 13.78 | 4,757.58 | 0.01 | 7,276,926.49 | zero cached tokens reported |
| 131072 | 28.28 | 4,635.12 | 0.01 | 8,882,624.02 | zero cached tokens reported |
| 262144 | 60.31 | 4,346.30 | 0.05 | 5,038,614.57 | zero cached tokens reported |
