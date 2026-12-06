# ernie · SparkModelBench

2x NVIDIA DGX Spark (GB10, 128 GB unified memory each) · spark-ernie55 v0.4.5 (lastingchild/spark-ernie55, vllm-ernie @ 2d5a07220, ENABLE_FLASHINDEXER=0)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `3d80dc355413`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 16.30 | 1058 |
| node-idempotency | True | True | 21.30 | 1359 |
| go-worker-pool | True | True | 109.60 | 4282 |
| go-transfer-ledger | True | True | 86.50 | 3404 |
| statement-redact | False | True | 52.10 | 2308 |
| stock-transfer | True | True | 5.60 | 281 |
| payment-recovery | True | True | 7.60 | 486 |
| ticket-routing | True | True | 3.60 | 177 |
| evidence-revisions | True | True | 3.30 | 210 |
| multilingual-evidence | True | True | 3.80 | 247 |
| long-context-retrieval | True | True | 5.00 | 120 |
| security-boundary | True | True | 12.50 | 608 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,218 | 1.36826 | 3.93 | 0 | 18.78 |
| Long 32K doc | 29,060 | 0.61846 | 1.86 | 0 | 10.53 |
| Overall | 51,278 | 0.94334 | 2.57 | 0 | 29.31 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 112.87 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,590 | 6/6 | 13.61 |
| 32768 | 19,110 | 6/6 | 20.81 |
| 65536 | 38,150 | 6/6 | 28.12 |
| 131072 | 72,320 | 6/6 | 50.33 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 99.78 | 38.30 | 3447 | 5/5 |
| prose | 47.27 | 25.90 | 1186 | 5/5 |
| structured | 120.00 | 6.06 | 709 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 66.29 | 70.71 | 0.24 |
| 2 | 93.77 | 54.72 | 0.29 |
| 4 | 142.02 | 42.58 | 0.50 |
| 8 | 224.01 | 35.05 | 0.75 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 32.74 | 3.91, 8.32, 12.79, 16.53 | 0.75 | True |
| 1 | 32.18 | 3.91, 8.27, 12.76, 16.52 | 0.82 | True |
| 2 | 33.07 | 3.90, 8.26, 12.71, 16.51 | 0.76 | True |
| 3 | 32.81 | 3.86, 8.23, 13.09, 16.51 | 0.94 | True |

Median measured wall time **32.81 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.02 | 4,046.53 | 0.28 | 28,935.75 | zero cached tokens reported |
| 32768 | 8.01 | 4,092.74 | 0.29 | 113,913.45 | zero cached tokens reported |
| 65536 | 16.56 | 3,956.95 | 0.32 | 204,854.41 | zero cached tokens reported |
| 131072 | 35.88 | 3,652.72 | 0.41 | 318,659.54 | zero cached tokens reported |
| 262144 | 83.93 | 3,123.52 | 0.60 | 435,528.22 | zero cached tokens reported |
