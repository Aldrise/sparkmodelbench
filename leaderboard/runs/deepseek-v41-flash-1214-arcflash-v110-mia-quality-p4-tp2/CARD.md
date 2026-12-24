# DeepSeek-V4.1-Flash-1214 · SparkModelBench

2x ASUS Ascent GX10 (NVIDIA GB10, DGX Spark class, 128 GB unified memory each), stock unlocked GPU clocks, sparkgov v0.1.4 balanced --no-cpu + host low-latency tuning (NVMe APST off, 15 us PM QoS) · TensorFold zig-dsv41 (wojo/ArcFlash-DSV41-1214-4M-2x-Spark v1.1.0 @ 97a5c0537e16, 0001..0202)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `2fe732b416a9`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 20.20 | 1504 |
| node-idempotency | True | True | 29.20 | 2261 |
| go-worker-pool | True | True | 87.40 | 5240 |
| go-transfer-ledger | True | True | 89.70 | 5588 |
| statement-redact | True | True | 260.00 | 18073 |
| stock-transfer | True | True | 6.00 | 398 |
| payment-recovery | True | True | 8.20 | 620 |
| ticket-routing | True | True | 3.60 | 201 |
| evidence-revisions | True | True | 4.00 | 291 |
| multilingual-evidence | True | True | 4.20 | 317 |
| long-context-retrieval | True | True | 5.50 | 126 |
| security-boundary | True | True | 12.10 | 688 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.30857 | 3.70 | 0 | 33.98 |
| Long 32K doc | 31,430 | 0.56040 | 1.75 | 0 | 20.01 |
| Overall | 54,957 | 0.88069 | 2.41 | 0 | 54.00 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 106.75 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 15.11 |
| 32768 | 19,115 | 6/6 | 17.84 |
| 65536 | 38,155 | 6/6 | 29.02 |
| 131072 | 72,325 | 6/6 | 44.78 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 81.09 | 55.22 | 4733 | 5/5 |
| prose | 52.78 | 39.42 | 2045 | 5/5 |
| structured | 115.68 | 6.34 | 695 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 58.85 | 64.41 | 0.40 |
| 2 | 89.38 | 50.36 | 0.65 |
| 4 | 132.54 | 38.83 | 1.21 |
| 8 | 163.46 | 25.04 | 2.16 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 29.72 | 6.20, 6.81, 12.69, 8.75 | 0.97 | True |
| 1 | 29.34 | 6.10, 6.32, 9.23, 11.06 | 0.94 | True |
| 2 | 28.64 | 6.00, 6.29, 9.20, 11.02 | 0.98 | True |
| 3 | 28.38 | 6.00, 6.27, 9.18, 11.02 | 0.98 | True |

Median measured wall time **28.64 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.83 | 4,486.71 | 0.23 | 36,078.57 | zero cached tokens reported |
| 32768 | 6.00 | 5,463.79 | 0.25 | 132,657.52 | zero cached tokens reported |
| 65536 | 11.61 | 5,644.70 | 0.26 | 255,322.80 | zero cached tokens reported |
| 131072 | 23.32 | 5,620.52 | 0.27 | 478,248.02 | zero cached tokens reported |
| 262144 | 47.51 | 5,518.23 | 0.33 | 803,169.24 | zero cached tokens reported |
