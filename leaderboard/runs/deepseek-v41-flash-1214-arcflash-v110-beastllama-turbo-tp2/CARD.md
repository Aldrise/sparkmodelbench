# DeepSeek-V4.1-Flash-1214 · SparkModelBench

2x ASUS Ascent GX10 (NVIDIA GB10, DGX Spark class, 128 GB unified memory each), sparkgov v0.1.4 balanced --no-cpu + spark-low-latency + spark-pm-qos (15 us) · TensorFold zig-dsv41 (wojo/dsv41-1214-2x-spark-4m-turbo v1.1.0-rc1, 0001..0201, stage3)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `5b1c2e838fc4`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 16.20 | 1199 |
| node-idempotency | True | True | 42.50 | 3394 |
| go-worker-pool | True | True | 172.00 | 9894 |
| go-transfer-ledger | True | True | 92.10 | 5915 |
| statement-redact | False | True | 271.40 | 19702 |
| stock-transfer | True | True | 6.00 | 390 |
| payment-recovery | True | True | 8.70 | 627 |
| ticket-routing | True | True | 3.40 | 184 |
| evidence-revisions | True | True | 4.00 | 289 |
| multilingual-evidence | True | True | 3.90 | 309 |
| long-context-retrieval | True | True | 6.20 | 127 |
| security-boundary | True | True | 9.10 | 488 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29885 | 3.67 | 0 | 35.54 |
| Long 32K doc | 31,430 | 0.55840 | 1.75 | 0 | 22.60 |
| Overall | 54,957 | 0.87538 | 2.40 | 0 | 58.14 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 105.49 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 12.56 |
| 32768 | 19,115 | 6/6 | 17.19 |
| 65536 | 38,155 | 6/6 | 30.22 |
| 131072 | 72,325 | 6/6 | 45.52 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 81.57 | 43.70 | 3609 | 5/5 |
| prose | 58.76 | 33.62 | 2309 | 5/5 |
| structured | 113.51 | 4.33 | 447 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 59.96 | 65.67 | 0.39 |
| 2 | 83.03 | 47.98 | 0.67 |
| 4 | 116.28 | 35.29 | 1.25 |
| 8 | 157.01 | 24.22 | 2.34 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 30.47 | 6.94, 11.94, 14.05, 5.70 | 1.23 | True |
| 1 | 30.39 | 6.75, 11.69, 13.73, 5.50 | 1.19 | True |
| 2 | 30.61 | 6.62, 7.37, 13.74, 9.66 | 1.20 | True |
| 3 | 30.35 | 6.60, 7.20, 13.47, 9.41 | 1.21 | True |

Median measured wall time **30.39 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.97 | 4,157.43 | 0.20 | 41,985.07 | zero cached tokens reported |
| 32768 | 6.57 | 4,990.27 | 0.21 | 152,571.81 | zero cached tokens reported |
| 65536 | 12.77 | 5,133.63 | 0.23 | 282,927.88 | zero cached tokens reported |
| 131072 | 25.59 | 5,121.80 | 0.25 | 518,702.61 | zero cached tokens reported |
| 262144 | 51.75 | 5,065.61 | 0.29 | 898,233.30 | zero cached tokens reported |
