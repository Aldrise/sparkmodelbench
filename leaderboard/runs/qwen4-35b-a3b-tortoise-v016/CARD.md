# Qwen/Qwen4-35B-A3B-NVFP4 · SparkModelBench

1x NVIDIA DGX Spark (GB10, sm_121, 128 GB unified LPDDR5X) · Tortoise (qwen4-engine v0.1.6 @ f9d09c8, native Rust + CUDA 13.0 sm_121)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `d70ec8e1ad03`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 17.90 | 1073 |
| node-idempotency | True | True | 63.00 | 4969 |
| go-worker-pool | True | True | 157.60 | 8981 |
| go-transfer-ledger | True | True | 136.00 | 7998 |
| statement-redact | False | False | 129.30 | 8537 |
| stock-transfer | True | True | 6.70 | 304 |
| payment-recovery | True | True | 13.90 | 799 |
| ticket-routing | True | True | 4.70 | 260 |
| evidence-revisions | True | True | 5.60 | 267 |
| multilingual-evidence | True | True | 6.30 | 324 |
| long-context-retrieval | True | True | 6.90 | 114 |
| security-boundary | False | True | 17.10 | 1050 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32435 | 3.76 | 0 | 38.15 |
| Long 32K doc | 31,466 | 0.61701 | 1.85 | 0 | 37.45 |
| Overall | 55,671 | 0.92455 | 2.52 | 0 | 75.60 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 456.19 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 32.63 |
| 32768 | 38,153 | 6/6 | 61.27 |
| 65536 | 76,233 | 6/6 | 121.98 |
| 131072 | 144,573 | 6/6 | 240.31 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 90.40 | 66.89 | 6017 | 5/5 |
| prose | 63.04 | 24.73 | 1562 | 5/5 |
| structured | 126.31 | 8.13 | 996 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 87.04 | 95.89 | 0.29 |
| 2 | 97.78 | 55.79 | 0.37 |
| 4 | 127.08 | 34.30 | 0.67 |
| 8 | 175.73 | 23.53 | 0.81 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 37.38 | 6.76, 16.96, 22.07, 8.14 | 0.87 | True |
| 1 | 36.10 | 6.19, 16.20, 21.24, 7.50 | 0.83 | True |
| 2 | 36.09 | 6.18, 16.19, 21.20, 7.48 | 0.83 | True |
| 3 | 36.03 | 6.18, 16.19, 21.22, 7.48 | 0.82 | True |

Median measured wall time **36.09 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.15 | 3,801.47 | 0.02 | 361,933.38 | zero cached tokens reported |
| 32768 | 8.13 | 4,027.93 | 0.03 | 1,280,950.71 | zero cached tokens reported |
| 65536 | 16.52 | 3,968.05 | 0.03 | 2,108,148.10 | zero cached tokens reported |
| 131072 | 36.22 | 3,618.57 | 0.05 | 2,513,991.98 | zero cached tokens reported |
| 262144 | 76.07 | 3,446.23 | 0.07 | 3,615,430.23 | zero cached tokens reported |
