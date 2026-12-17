# deepseek-v4-flash-vision-exp · SparkModelBench

2x NVIDIA DGX Spark (GB10 sm_121a, dual-rail ConnectX-7 200GbE RoCE v2 RDMA) · RAD v0.90.0 (rad-dsv41 TP=2 + DSpark MTP + Coal6 + Chunked Prefill Interleaving)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `c723b873afe2`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 10.30 | 935 |
| node-idempotency | True | True | 17.00 | 1599 |
| go-worker-pool | True | True | 133.70 | 8253 |
| go-transfer-ledger | True | True | 90.90 | 5452 |
| statement-redact | False | False | 303.80 | 26626 |
| stock-transfer | True | True | 4.10 | 343 |
| payment-recovery | True | True | 31.20 | 2225 |
| ticket-routing | True | True | 2.50 | 153 |
| evidence-revisions | True | True | 3.00 | 287 |
| multilingual-evidence | True | True | 3.30 | 311 |
| long-context-retrieval | True | True | 9.00 | 113 |
| security-boundary | True | True | 11.00 | 638 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.30771 | 3.70 | 0 | 24.15 |
| Long 32K doc | 31,430 | 0.56859 | 1.77 | 0 | 20.84 |
| Overall | 54,957 | 0.88501 | 2.42 | 0 | 44.99 |

## Enntity · long-context 2-hop needles

Overall: **23/24** (95.83%) in 221.50 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 17.73 |
| 32768 | 19,115 | 6/6 | 40.51 |
| 65536 | 38,155 | 6/6 | 63.73 |
| 131072 | 72,325 | 5/6 | 99.53 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 88.48 | 51.14 | 4330 | 5/5 |
| prose | 50.73 | 24.04 | 1235 | 5/5 |
| structured | 128.34 | 3.64 | 445 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 66.37 | 69.77 | 0.20 |
| 2 | 96.77 | 51.88 | 0.28 |
| 4 | 163.00 | 43.80 | 0.31 |
| 8 | 212.84 | 28.69 | 0.47 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 56.81 | 7.97, 16.74, 26.30, 35.88 | 0.70 | True |
| 1 | 56.58 | 7.73, 16.28, 25.62, 35.06 | 0.69 | True |
| 2 | 55.63 | 7.74, 16.26, 25.60, 34.98 | 0.69 | True |
| 3 | 56.77 | 7.68, 16.21, 25.53, 34.90 | 0.70 | True |

Median measured wall time **56.58 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 3.96 | 2,067.83 | 0.03 | 258,667.51 | zero cached tokens reported |
| 32768 | 15.87 | 2,065.00 | 0.03 | 997,655.66 | zero cached tokens reported |
| 65536 | 32.56 | 2,013.01 | 0.04 | 1,784,992.51 | zero cached tokens reported |
| 131072 | 65.54 | 1,999.80 | 0.04 | 3,295,999.19 | zero cached tokens reported |
| 262144 | 137.39 | 1,908.06 | 0.04 | 5,847,512.83 | zero cached tokens reported |
