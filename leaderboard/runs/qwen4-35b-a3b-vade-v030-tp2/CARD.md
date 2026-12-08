# qwen4-35b-a3b-fp8 · SparkModelBench

2x NVIDIA DGX Spark (GB10, 128 GB unified each) · Vade v0.3.0 (2x Spark)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-vade-v030-tp2` · suite `8077f15f3a45`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 9.30 | 867 |
| node-idempotency | True | True | 19.70 | 2230 |
| go-worker-pool | False | True | 50.70 | 2727 |
| go-transfer-ledger | False | True | 70.00 | 3268 |
| statement-redact | False | True | 130.40 | 11884 |
| stock-transfer | True | True | 5.30 | 361 |
| payment-recovery | True | True | 9.90 | 777 |
| ticket-routing | True | True | 3.50 | 252 |
| evidence-revisions | True | True | 4.40 | 289 |
| multilingual-evidence | True | True | 5.20 | 399 |
| long-context-retrieval | True | True | 5.90 | 141 |
| security-boundary | False | True | 11.10 | 898 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.31648 | 3.73 | 0 | 20.98 |
| Long 32K doc | 31,466 | 0.60830 | 1.84 | 0 | 20.28 |
| Overall | 55,671 | 0.91621 | 2.50 | 0 | 41.25 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 138.48 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 10.46 |
| 32768 | 38,153 | 6/6 | 20.86 |
| 65536 | 76,233 | 6/6 | 39.96 |
| 131072 | 144,573 | 6/6 | 67.20 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 146.78 | 44.73 | 6253 | 5/5 |
| prose | 80.35 | 18.34 | 1443 | 5/5 |
| structured | 244.67 | 4.19 | 997 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 104.24 | 109.68 | 0.13 |
| 2 | 152.14 | 82.05 | 0.19 |
| 4 | 210.60 | 61.59 | 0.28 |
| 8 | 254.97 | 33.58 | 0.43 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 25.92 | 3.80, 11.94, 12.23, 12.53 | 1.32 | True |
| 1 | 25.72 | 3.80, 11.90, 12.19, 12.49 | 1.32 | True |
| 2 | 26.22 | 3.79, 11.89, 12.18, 12.47 | 1.32 | True |
| 3 | 25.69 | 3.80, 11.89, 12.19, 12.49 | 1.31 | True |

Median measured wall time **25.72 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.67 | 4,909.21 | 0.01 | 1,520,980.32 | zero cached tokens reported |
| 32768 | 6.65 | 4,929.41 | 0.01 | 4,549,215.61 | zero cached tokens reported |
| 65536 | 13.42 | 4,883.81 | 0.01 | 7,144,445.66 | zero cached tokens reported |
| 131072 | 27.59 | 4,751.62 | 0.01 | 9,156,269.65 | zero cached tokens reported |
| 262144 | 58.90 | 4,450.53 | 0.05 | 5,439,010.73 | zero cached tokens reported |
