# DeepSeek-V4.1-Flash-1214 · SparkModelBench

2x ASUS Ascent GX10 (NVIDIA GB10, DGX Spark class, 128 GB unified memory each), sparkgov v0.1.4 balanced --no-cpu + spark-low-latency + spark-pm-qos (15 us) · TensorFold zig-dsv41 (wojo/dsv41-1214-2x-spark-4m-turbo v1.1.0-rc1, 0001..0201, stage3)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `5b1c2e838fc4`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 23.20 | 1789 |
| node-idempotency | True | True | 39.80 | 3190 |
| go-worker-pool | True | True | 185.90 | 9249 |
| go-transfer-ledger | True | True | 157.50 | 7467 |
| statement-redact | False | False | 290.40 | 21468 |
| stock-transfer | True | True | 6.10 | 398 |
| payment-recovery | True | True | 8.20 | 620 |
| ticket-routing | True | True | 3.50 | 201 |
| evidence-revisions | True | True | 4.10 | 291 |
| multilingual-evidence | True | True | 4.00 | 317 |
| long-context-retrieval | True | True | 5.00 | 126 |
| security-boundary | True | True | 12.20 | 688 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.30857 | 3.70 | 0 | 34.41 |
| Long 32K doc | 31,430 | 0.56040 | 1.75 | 0 | 20.06 |
| Overall | 54,957 | 0.88069 | 2.41 | 0 | 54.47 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 91.55 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 14.22 |
| 32768 | 19,115 | 6/6 | 17.74 |
| 65536 | 38,155 | 6/6 | 24.03 |
| 131072 | 72,325 | 6/6 | 35.56 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 83.11 | 42.92 | 3547 | 5/5 |
| prose | 61.38 | 34.89 | 2169 | 5/5 |
| structured | 116.07 | 6.26 | 695 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 58.93 | 64.30 | 0.38 |
| 2 | 95.68 | 54.12 | 0.59 |
| 4 | 124.98 | 37.56 | 1.35 |
| 8 | 161.89 | 24.83 | 2.30 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 29.32 | 6.03, 6.62, 12.31, 8.54 | 1.05 | True |
| 1 | 28.70 | 5.87, 6.15, 8.91, 10.65 | 1.05 | True |
| 2 | 28.41 | 5.86, 6.12, 8.90, 10.64 | 1.10 | True |
| 3 | 28.71 | 5.91, 6.18, 8.96, 10.77 | 1.06 | True |

Median measured wall time **28.70 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.72 | 4,751.43 | 0.20 | 41,098.30 | zero cached tokens reported |
| 32768 | 5.87 | 5,584.32 | 0.22 | 151,277.19 | zero cached tokens reported |
| 65536 | 11.10 | 5,902.68 | 0.23 | 287,482.73 | zero cached tokens reported |
| 131072 | 22.43 | 5,842.19 | 0.26 | 511,199.25 | zero cached tokens reported |
| 262144 | 45.99 | 5,700.20 | 0.31 | 855,254.31 | zero cached tokens reported |
