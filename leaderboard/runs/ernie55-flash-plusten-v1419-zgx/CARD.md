# baidu/ERNIE-5.5-Flash · SparkModelBench

2x HP ZGX (NVIDIA GB10, 128 GB unified memory each) · PlusTen-AI/Ernie-5.5-Flash-Tp2 v1.4.19 @ 9d6022d (C++/CUDA engine, ./start.sh; image ernie55-plus:a96e5971 built locally from its Dockerfile on nvcr.io/nvidia/pytorch:26.07-py3)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `ernie55-flash-plusten-v1419-zgx` · suite `3ecf4b941f73`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 11.60 | 804 |
| node-idempotency | True | True | 26.50 | 2120 |
| go-worker-pool | True | True | 87.00 | 3784 |
| go-transfer-ledger | True | True | 52.60 | 2059 |
| statement-redact | True | True | 98.20 | 5134 |
| stock-transfer | True | True | 3.40 | 210 |
| payment-recovery | True | True | 9.20 | 524 |
| ticket-routing | True | True | 3.50 | 209 |
| evidence-revisions | True | True | 2.90 | 200 |
| multilingual-evidence | True | True | 3.30 | 237 |
| long-context-retrieval | True | True | 5.40 | 120 |
| security-boundary | True | True | 9.40 | 447 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,172 | 1.36602 | 3.92 | 0 | 21.07 |
| Long 32K doc | 29,059 | 0.61950 | 1.86 | 0 | 9.55 |
| Overall | 51,231 | 0.94259 | 2.57 | 0 | 30.63 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 110.57 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,590 | 6/6 | 12.60 |
| 32768 | 19,110 | 6/6 | 18.51 |
| 65536 | 38,150 | 6/6 | 28.90 |
| 131072 | 72,320 | 6/6 | 50.56 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 91.18 | 32.44 | 2750 | 5/5 |
| prose | 47.98 | 25.68 | 1201 | 5/5 |
| structured | 113.62 | 6.34 | 710 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 71.88 | 77.63 | 0.28 |
| 2 | 80.25 | 48.01 | 0.47 |
| 4 | 121.99 | 37.92 | 0.40 |
| 8 | 197.16 | 31.02 | 0.51 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 30.17 | 4.12, 7.33, 10.57, 13.86 | 2.15 | True |
| 1 | 31.04 | 4.14, 7.33, 10.58, 13.87 | 2.14 | True |
| 2 | 30.06 | 4.12, 7.31, 10.56, 13.84 | 2.14 | True |
| 3 | 29.90 | 4.13, 7.33, 10.56, 13.86 | 2.14 | True |

Median measured wall time **30.06 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.12 | 3,866.96 | 0.05 | 164,557.47 | zero cached tokens reported |
| 32768 | 8.34 | 3,928.96 | 0.06 | 555,776.05 | zero cached tokens reported |
| 65536 | 16.98 | 3,859.83 | 0.07 | 960,882.06 | zero cached tokens reported |
| 131072 | 35.99 | 3,641.52 | 0.08 | 1,609,114.12 | zero cached tokens reported |
| 262144 | 81.19 | 3,228.97 | 0.09 | 2,774,597.80 | zero cached tokens reported |
