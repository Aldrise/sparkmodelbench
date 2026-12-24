# DeepSeek-V4.1-Flash-1214 · SparkModelBench

2x ASUS Ascent GX10 (NVIDIA GB10, DGX Spark class, 128 GB unified memory each), stock unlocked GPU clocks, sparkgov v0.1.4 balanced --no-cpu + host low-latency tuning (NVMe APST off, 15 us PM QoS) · TensorFold zig-dsv41 (wojo/ArcFlash-DSV41-1214-4M-2x-Spark v1.1.0 @ 97a5c0537e16, 0001..0202)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `2fe732b416a9`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 14.10 | 1076 |
| node-idempotency | True | True | 32.80 | 2853 |
| go-worker-pool | True | True | 159.60 | 10919 |
| go-transfer-ledger | True | True | 127.30 | 8916 |
| statement-redact | False | False | 251.90 | 18309 |
| stock-transfer | True | True | 5.70 | 404 |
| payment-recovery | True | True | 9.20 | 707 |
| ticket-routing | True | True | 3.30 | 202 |
| evidence-revisions | True | True | 3.80 | 291 |
| multilingual-evidence | True | True | 4.00 | 317 |
| long-context-retrieval | True | True | 5.60 | 126 |
| security-boundary | True | True | 10.40 | 640 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.30857 | 3.70 | 0 | 33.94 |
| Long 32K doc | 31,430 | 0.56040 | 1.75 | 0 | 20.04 |
| Overall | 54,957 | 0.88069 | 2.41 | 0 | 53.98 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 94.16 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 13.10 |
| 32768 | 19,115 | 6/6 | 16.35 |
| 65536 | 38,155 | 6/6 | 24.88 |
| 131072 | 72,325 | 6/6 | 39.83 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 91.44 | 58.30 | 5298 | 5/5 |
| prose | 56.19 | 26.61 | 1475 | 5/5 |
| structured | 123.22 | 5.98 | 691 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 62.41 | 69.32 | 0.40 |
| 2 | 91.85 | 54.26 | 0.58 |
| 4 | 134.34 | 40.25 | 1.21 |
| 8 | 166.71 | 25.75 | 2.14 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 27.89 | 6.22, 6.85, 12.69, 8.81 | 0.99 | True |
| 1 | 27.34 | 6.01, 6.29, 9.14, 10.98 | 0.98 | True |
| 2 | 27.23 | 6.04, 6.30, 9.25, 11.10 | 0.98 | True |
| 3 | 27.67 | 6.14, 6.71, 12.44, 8.61 | 0.95 | True |

Median measured wall time **27.34 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.97 | 4,154.31 | 0.23 | 36,168.89 | zero cached tokens reported |
| 32768 | 6.14 | 5,335.85 | 0.25 | 129,294.46 | zero cached tokens reported |
| 65536 | 11.71 | 5,598.94 | 0.26 | 251,219.95 | zero cached tokens reported |
| 131072 | 23.34 | 5,615.91 | 0.28 | 469,590.14 | zero cached tokens reported |
| 262144 | 47.52 | 5,516.88 | 0.32 | 822,740.35 | zero cached tokens reported |
