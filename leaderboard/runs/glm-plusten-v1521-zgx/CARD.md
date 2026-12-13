# zai-org/GLM-5.3-Flash · SparkModelBench

2x HP ZGX (NVIDIA GB10, 128 GB unified memory each) · PlusTen-AI/GLM5.3-Flash-TP2 v1.5.21 @ 6bfa476 (C++/CUDA engine, ./start.sh; image glm53f-plus:24f6df8e built locally from its Dockerfile on nvcr.io/nvidia/pytorch:26.07-py3)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `glm53-flash-plusten-v1521-zgx` · suite `3ecf4b941f73`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 10.60 | 518 |
| node-idempotency | True | True | 19.00 | 1002 |
| go-worker-pool | True | True | 55.40 | 1564 |
| go-transfer-ledger | True | True | 70.10 | 2130 |
| statement-redact | False | True | 182.50 | 10973 |
| stock-transfer | True | True | 3.60 | 140 |
| payment-recovery | True | True | 6.10 | 286 |
| ticket-routing | True | True | 2.90 | 104 |
| evidence-revisions | True | True | 2.50 | 96 |
| multilingual-evidence | True | True | 3.10 | 139 |
| long-context-retrieval | True | True | 5.70 | 41 |
| security-boundary | True | True | 7.30 | 292 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,380 | 1.52155 | 4.58 | 0 | 25.32 |
| Long 32K doc | 28,868 | 0.69671 | 2.01 | 0 | 9.52 |
| Overall | 51,248 | 1.05692 | 2.88 | 0 | 34.85 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 137.95 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 13,281 | 6/6 | 13.92 |
| 32768 | 26,436 | 6/6 | 21.73 |
| 65536 | 52,880 | 6/6 | 37.13 |
| 131072 | 100,064 | 6/6 | 65.17 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 62.27 | 32.48 | 2036 | 5/5 |
| prose | 37.66 | 27.60 | 1013 | 5/5 |
| structured | 86.76 | 5.52 | 446 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 47.27 | 51.13 | 0.43 |
| 2 | 66.25 | 37.11 | 0.66 |
| 4 | 93.67 | 26.31 | 1.07 |
| 8 | 152.16 | 21.23 | 1.28 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 41.92 | 5.01, 9.37, 13.84, 18.27 | 2.43 | True |
| 1 | 40.93 | 5.16, 9.54, 14.01, 18.41 | 2.43 | True |
| 2 | 41.60 | 5.05, 9.38, 13.84, 18.23 | 2.42 | True |
| 3 | 41.72 | 5.04, 9.43, 13.91, 18.31 | 2.43 | True |

Median measured wall time **41.60 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.56 | 3,194.40 | 0.05 | 163,676.32 | zero cached tokens reported |
| 32768 | 9.18 | 3,571.10 | 0.06 | 578,510.65 | zero cached tokens reported |
| 65536 | 18.15 | 3,610.57 | 0.07 | 979,816.40 | zero cached tokens reported |
| 131072 | 36.45 | 3,596.22 | 0.08 | 1,652,695.82 | zero cached tokens reported |
| 262144 | 73.92 | 3,546.29 | 0.10 | 2,572,864.32 | zero cached tokens reported |
