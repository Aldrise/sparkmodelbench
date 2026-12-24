# DeepSeek-V4.1-Flash-1214 · SparkModelBench

2x ASUS Ascent GX10 (NVIDIA GB10, DGX Spark class, 128 GB unified memory each), sparkgov v0.1.4 balanced --no-cpu + spark-low-latency + spark-pm-qos (15 us) · TensorFold zig-dsv41 (wojo/dsv41-1214-2x-spark-4m-turbo v1.1.0-rc1, 0001..0201, stage3)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `5b1c2e838fc4`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 14.10 | 1068 |
| node-idempotency | True | True | 35.90 | 3184 |
| go-worker-pool | True | True | 132.60 | 7908 |
| go-transfer-ledger | True | True | 173.50 | 5959 |
| statement-redact | False | True | 254.80 | 18897 |
| stock-transfer | True | True | 5.90 | 404 |
| payment-recovery | True | True | 9.20 | 707 |
| ticket-routing | True | True | 3.30 | 202 |
| evidence-revisions | True | True | 4.00 | 295 |
| multilingual-evidence | True | True | 3.70 | 317 |
| long-context-retrieval | True | True | 1.60 | 126 |
| security-boundary | True | True | 10.40 | 640 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.30857 | 3.70 | 0 | 33.75 |
| Long 32K doc | 31,430 | 0.56040 | 1.75 | 0 | 20.21 |
| Overall | 54,957 | 0.88069 | 2.41 | 0 | 53.96 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 33.29 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 7.08 |
| 32768 | 19,115 | 6/6 | 7.25 |
| 65536 | 38,155 | 6/6 | 9.80 |
| 131072 | 72,325 | 6/6 | 9.16 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 89.79 | 39.81 | 3546 | 5/5 |
| prose | 55.62 | 25.44 | 1402 | 5/5 |
| structured | 124.60 | 5.91 | 691 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 63.76 | 70.30 | 0.37 |
| 2 | 94.23 | 53.24 | 0.65 |
| 4 | 134.25 | 40.51 | 1.07 |
| 8 | 166.62 | 26.29 | 2.32 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 27.94 | 6.60, 7.18, 12.49, 9.09 | 1.12 | True |
| 1 | 29.03 | 6.65, 11.46, 13.40, 5.50 | 1.21 | True |
| 2 | 28.51 | 6.17, 6.95, 13.03, 8.77 | 1.45 | True |
| 3 | 27.77 | 6.21, 6.75, 12.43, 8.57 | 1.08 | True |

Median measured wall time **28.51 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.95 | 2,779.76 | 0.20 | 40,184.05 | zero cached tokens reported |
| 32768 | 5.72 | 5,725.41 | 0.21 | 155,041.40 | zero cached tokens reported |
| 65536 | 11.30 | 5,799.51 | 0.24 | 277,759.65 | zero cached tokens reported |
| 131072 | 22.48 | 5,829.66 | 0.25 | 516,102.61 | zero cached tokens reported |
| 262144 | 45.64 | 5,743.97 | 0.30 | 871,289.50 | zero cached tokens reported |
