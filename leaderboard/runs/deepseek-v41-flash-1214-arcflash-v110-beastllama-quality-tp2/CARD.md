# DeepSeek-V4.1-Flash-1214 · SparkModelBench

2x ASUS Ascent GX10 (NVIDIA GB10, DGX Spark class, 128 GB unified memory each), sparkgov v0.1.4 balanced --no-cpu + spark-low-latency + spark-pm-qos (15 us) · TensorFold zig-dsv41 (wojo/dsv41-1214-2x-spark-4m-turbo v1.1.0-rc1, 0001..0202, stage3)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `5b1c2e838fc4`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 14.70 | 1064 |
| node-idempotency | True | True | 43.80 | 3157 |
| go-worker-pool | True | True | 151.10 | 8062 |
| go-transfer-ledger | True | True | 131.60 | 7720 |
| statement-redact | False | True | 137.00 | 7966 |
| stock-transfer | True | True | 6.90 | 432 |
| payment-recovery | True | True | 9.40 | 655 |
| ticket-routing | True | True | 3.50 | 183 |
| evidence-revisions | True | True | 4.20 | 295 |
| multilingual-evidence | True | True | 4.30 | 309 |
| long-context-retrieval | True | True | 5.60 | 127 |
| security-boundary | True | True | 11.90 | 601 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29885 | 3.67 | 0 | 35.40 |
| Long 32K doc | 31,430 | 0.55840 | 1.75 | 0 | 22.52 |
| Overall | 54,957 | 0.87538 | 2.40 | 0 | 57.92 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 102.90 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 15.36 |
| 32768 | 19,115 | 6/6 | 19.48 |
| 65536 | 38,155 | 6/6 | 28.43 |
| 131072 | 72,325 | 6/6 | 39.63 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 78.22 | 46.98 | 3618 | 5/5 |
| prose | 56.95 | 37.53 | 2157 | 5/5 |
| structured | 104.79 | 6.97 | 693 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 53.12 | 57.60 | 0.39 |
| 2 | 76.64 | 42.83 | 0.65 |
| 4 | 107.94 | 31.57 | 1.36 |
| 8 | 141.65 | 22.29 | 2.34 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 31.93 | 7.04, 12.27, 14.33, 6.04 | 1.34 | True |
| 1 | 31.64 | 7.00, 12.00, 14.15, 5.78 | 1.23 | True |
| 2 | 31.29 | 6.78, 11.71, 13.82, 5.51 | 1.19 | True |
| 3 | 31.37 | 6.85, 11.81, 13.91, 5.61 | 1.18 | True |

Median measured wall time **31.37 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.69 | 3,049.94 | 0.20 | 40,001.76 | zero cached tokens reported |
| 32768 | 6.73 | 4,868.05 | 0.21 | 154,075.47 | zero cached tokens reported |
| 65536 | 12.89 | 5,083.59 | 0.24 | 277,274.30 | zero cached tokens reported |
| 131072 | 25.60 | 5,120.47 | 0.25 | 519,984.61 | zero cached tokens reported |
| 262144 | 51.89 | 5,051.86 | 0.29 | 905,390.33 | zero cached tokens reported |
