# DeepSeek-V4.1-Flash-1214 · SparkModelBench

2x ASUS Ascent GX10 (NVIDIA GB10, DGX Spark class, 128 GB unified memory each), stock unlocked GPU clocks, sparkgov v0.1.4 balanced --no-cpu + host low-latency tuning (NVMe APST off, 15 us PM QoS) · TensorFold zig-dsv41 (wojo/ArcFlash-DSV41-1214-4M-2x-Spark v1.1.0 @ 97a5c0537e16, 0001..0202)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `2fe732b416a9`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 16.30 | 1199 |
| node-idempotency | True | True | 42.30 | 3360 |
| go-worker-pool | True | True | 204.20 | 12406 |
| go-transfer-ledger | True | True | 113.50 | 7016 |
| statement-redact | False | False | 259.30 | 16746 |
| stock-transfer | True | True | 5.70 | 390 |
| payment-recovery | True | True | 8.50 | 627 |
| ticket-routing | True | True | 3.30 | 184 |
| evidence-revisions | True | True | 4.10 | 289 |
| multilingual-evidence | True | True | 4.20 | 309 |
| long-context-retrieval | True | True | 6.20 | 127 |
| security-boundary | True | True | 9.00 | 488 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29885 | 3.67 | 0 | 35.62 |
| Long 32K doc | 31,430 | 0.55840 | 1.75 | 0 | 22.53 |
| Overall | 54,957 | 0.87538 | 2.40 | 0 | 58.15 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 108.76 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 12.71 |
| 32768 | 19,115 | 6/6 | 17.16 |
| 65536 | 38,155 | 6/6 | 29.77 |
| 131072 | 72,325 | 6/6 | 49.12 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 82.49 | 62.47 | 5302 | 5/5 |
| prose | 59.19 | 33.44 | 2309 | 5/5 |
| structured | 113.89 | 4.31 | 447 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 59.40 | 65.36 | 0.41 |
| 2 | 82.47 | 48.33 | 0.66 |
| 4 | 117.12 | 35.08 | 1.21 |
| 8 | 155.37 | 24.24 | 2.17 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 30.92 | 7.40, 12.57, 14.74, 6.20 | 1.13 | True |
| 1 | 30.52 | 6.97, 12.05, 14.20, 5.72 | 1.09 | True |
| 2 | 30.12 | 7.04, 12.13, 14.24, 5.77 | 1.10 | True |
| 3 | 30.13 | 6.93, 11.97, 14.10, 5.66 | 1.09 | True |

Median measured wall time **30.13 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.07 | 3,959.59 | 0.23 | 36,039.68 | zero cached tokens reported |
| 32768 | 6.88 | 4,761.09 | 0.25 | 133,452.80 | zero cached tokens reported |
| 65536 | 13.38 | 4,898.11 | 0.26 | 255,216.41 | zero cached tokens reported |
| 131072 | 26.80 | 4,890.63 | 0.28 | 474,164.97 | zero cached tokens reported |
| 262144 | 54.80 | 4,783.36 | 0.33 | 793,690.30 | zero cached tokens reported |
