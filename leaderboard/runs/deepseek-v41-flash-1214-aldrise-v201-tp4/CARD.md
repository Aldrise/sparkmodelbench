# deepseek-v4.1-flash-1214 · SparkModelBench

4x NVIDIA DGX Spark (GB10 sm_121a, 128 GiB unified LPDDR5X each, all 4 headless) · ALDRISE Engine DSV41 V2 (v2_w72_r51)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `5f2ec1a830e6`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 11.60 | 1156 |
| node-idempotency | True | True | 16.00 | 1933 |
| go-worker-pool | True | True | 96.20 | 6952 |
| go-transfer-ledger | True | True | 89.40 | 6090 |
| statement-redact | False | False | 98.50 | 8997 |
| stock-transfer | True | True | 4.60 | 385 |
| payment-recovery | False | True | 6.20 | 652 |
| ticket-routing | True | True | 2.40 | 198 |
| evidence-revisions | True | True | 2.30 | 259 |
| multilingual-evidence | True | True | 3.20 | 328 |
| long-context-retrieval | True | True | 2.10 | 127 |
| security-boundary | True | True | 9.50 | 792 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29602 | 3.65 | 0 | 15.42 |
| Long 32K doc | 31,430 | 0.55349 | 1.74 | 0 | 5.05 |
| Overall | 54,957 | 0.87136 | 2.39 | 0 | 20.46 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 99.43 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 12.12 |
| 32768 | 19,115 | 6/6 | 18.42 |
| 65536 | 38,155 | 6/6 | 26.81 |
| 131072 | 72,325 | 6/6 | 42.08 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 116.70 | 46.74 | 5483 | 5/5 |
| prose | 85.56 | 26.00 | 2334 | 5/5 |
| structured | 174.70 | 4.16 | 687 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 83.03 | 91.28 | 0.29 |
| 2 | 119.86 | 65.38 | 0.33 |
| 4 | 175.21 | 46.70 | 0.36 |
| 8 | 267.80 | 35.81 | 0.44 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 15.63 | 1.11, 1.15, 1.25, 1.33 | 1.10 | True |
| 1 | 15.79 | 0.97, 1.00, 1.02, 1.06 | 1.06 | True |
| 2 | 15.31 | 0.97, 1.01, 1.03, 1.07 | 1.06 | True |
| 3 | 14.99 | 0.99, 1.01, 1.04, 1.07 | 1.05 | True |

Median measured wall time **15.31 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.55 | 14,861.31 | 0.01 | 1,242,341.52 | zero cached tokens reported |
| 32768 | 1.82 | 18,043.89 | 0.01 | 2,366,604.07 | zero cached tokens reported |
| 65536 | 3.51 | 18,652.05 | 0.02 | 2,859,711.13 | zero cached tokens reported |
| 131072 | 6.96 | 18,836.17 | 0.05 | 2,759,584.82 | zero cached tokens reported |
| 262144 | 14.09 | 18,610.77 | 0.06 | 4,076,572.58 | zero cached tokens reported |
