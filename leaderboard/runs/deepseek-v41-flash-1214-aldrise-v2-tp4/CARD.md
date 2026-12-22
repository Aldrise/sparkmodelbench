# deepseek-v4.1-flash-1214 · SparkModelBench

4x NVIDIA DGX Spark (GB10 sm_121a, 128 GiB unified LPDDR5X each, all 4 headless) · ALDRISE Engine DSV41 V2 (v2_w69_r6)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `5f2ec1a830e6`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 9.10 | 1015 |
| node-idempotency | True | True | 16.10 | 1973 |
| go-worker-pool | True | True | 74.90 | 5040 |
| go-transfer-ledger | True | True | 56.70 | 3690 |
| statement-redact | False | False | 115.40 | 8421 |
| stock-transfer | True | True | 4.40 | 388 |
| payment-recovery | True | True | 9.60 | 897 |
| ticket-routing | True | True | 2.50 | 180 |
| evidence-revisions | True | True | 2.70 | 259 |
| multilingual-evidence | True | True | 3.00 | 306 |
| long-context-retrieval | True | True | 2.30 | 99 |
| security-boundary | True | True | 7.30 | 561 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.30047 | 3.67 | 0 | 17.84 |
| Long 32K doc | 31,430 | 0.55699 | 1.75 | 0 | 4.01 |
| Overall | 54,957 | 0.87527 | 2.40 | 0 | 21.85 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 92.15 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 11.95 |
| 32768 | 19,115 | 6/6 | 14.92 |
| 65536 | 38,155 | 6/6 | 22.14 |
| 131072 | 72,325 | 6/6 | 43.14 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 118.28 | 43.97 | 5165 | 5/5 |
| prose | 74.21 | 26.41 | 2000 | 5/5 |
| structured | 173.48 | 3.76 | 689 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 95.94 | 106.58 | 0.31 |
| 2 | 114.41 | 61.85 | 0.34 |
| 4 | 169.25 | 45.71 | 0.37 |
| 8 | 251.61 | 34.15 | 0.49 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 15.73 | 1.13, 1.21, 1.32, 1.42 | 1.12 | True |
| 1 | 15.24 | 1.03, 1.11, 1.21, 1.31 | 1.12 | True |
| 2 | 15.09 | 1.04, 1.12, 1.20, 1.31 | 1.11 | True |
| 3 | 15.16 | 1.05, 1.12, 1.21, 1.29 | 1.10 | True |

Median measured wall time **15.16 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.62 | 13,281.56 | 0.01 | 1,524,660.34 | zero cached tokens reported |
| 32768 | 1.84 | 17,810.21 | 0.01 | 2,646,422.23 | zero cached tokens reported |
| 65536 | 3.51 | 18,691.95 | 0.02 | 2,828,118.93 | zero cached tokens reported |
| 131072 | 6.94 | 18,879.36 | 0.04 | 3,103,838.59 | zero cached tokens reported |
| 262144 | 14.32 | 18,305.71 | 0.07 | 3,945,634.34 | zero cached tokens reported |
