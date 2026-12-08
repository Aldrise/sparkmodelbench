# qwen4-35b-a3b-fp8 · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB unified) · Vade v0.3.0 (DFlash2)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `8077f15f3a45`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 12.20 | 867 |
| node-idempotency | True | True | 24.90 | 2230 |
| go-worker-pool | False | True | 56.60 | 2798 |
| go-transfer-ledger | False | False | 97.20 | 10633 |
| statement-redact | False | True | 162.00 | 11884 |
| stock-transfer | True | True | 6.90 | 361 |
| payment-recovery | True | True | 12.30 | 777 |
| ticket-routing | True | True | 4.40 | 252 |
| evidence-revisions | True | True | 5.50 | 289 |
| multilingual-evidence | True | True | 6.50 | 399 |
| long-context-retrieval | True | True | 6.70 | 141 |
| security-boundary | False | True | 13.40 | 898 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.31648 | 3.73 | 0 | 31.04 |
| Long 32K doc | 31,466 | 0.60830 | 1.84 | 0 | 30.44 |
| Overall | 55,671 | 0.91621 | 2.50 | 0 | 61.48 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 155.01 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 11.70 |
| 32768 | 38,153 | 6/6 | 23.05 |
| 65536 | 76,233 | 6/6 | 44.22 |
| 131072 | 144,573 | 6/6 | 76.04 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 113.22 | 54.63 | 6159 | 5/5 |
| prose | 68.69 | 28.18 | 1865 | 5/5 |
| structured | 185.12 | 5.53 | 997 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 99.90 | 106.36 | 0.15 |
| 2 | 127.79 | 70.20 | 0.22 |
| 4 | 168.40 | 49.97 | 0.31 |
| 8 | 263.89 | 37.55 | 0.52 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 29.17 | 4.13, 12.91, 14.76, 12.34 | 1.43 | True |
| 1 | 27.52 | 4.01, 12.72, 13.14, 13.55 | 1.43 | True |
| 2 | 28.69 | 4.02, 12.73, 13.13, 13.58 | 1.45 | True |
| 3 | 27.97 | 4.02, 12.74, 13.13, 13.53 | 1.41 | True |

Median measured wall time **27.97 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.75 | 4,676.22 | 0.00 | 3,180,124.22 | zero cached tokens reported |
| 32768 | 7.03 | 4,662.16 | 0.01 | 6,032,400.59 | zero cached tokens reported |
| 65536 | 14.26 | 4,595.67 | 0.01 | 8,063,984.25 | zero cached tokens reported |
| 131072 | 29.44 | 4,452.70 | 0.04 | 3,549,874.06 | zero cached tokens reported |
| 262144 | 63.37 | 4,137.02 | 0.12 | 2,139,304.86 | zero cached tokens reported |
