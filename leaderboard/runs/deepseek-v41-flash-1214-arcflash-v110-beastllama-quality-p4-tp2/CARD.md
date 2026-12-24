# DeepSeek-V4.1-Flash-1214 · SparkModelBench

2x ASUS Ascent GX10 (NVIDIA GB10, DGX Spark class, 128 GB unified memory each), stock unlocked GPU clocks, sparkgov v0.1.4 balanced --no-cpu + host low-latency tuning (NVMe APST off, 15 us PM QoS) · TensorFold zig-dsv41 (wojo/ArcFlash-DSV41-1214-4M-2x-Spark v1.1.0 @ 97a5c0537e16, 0001..0202)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `2fe732b416a9`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 14.90 | 1064 |
| node-idempotency | True | True | 44.20 | 3173 |
| go-worker-pool | True | True | 173.70 | 10286 |
| go-transfer-ledger | True | True | 135.50 | 8543 |
| statement-redact | True | True | 193.00 | 12346 |
| stock-transfer | True | True | 6.90 | 432 |
| payment-recovery | True | True | 9.40 | 655 |
| ticket-routing | True | True | 3.50 | 183 |
| evidence-revisions | True | True | 4.40 | 295 |
| multilingual-evidence | True | True | 4.40 | 309 |
| long-context-retrieval | True | True | 5.90 | 126 |
| security-boundary | True | True | 11.80 | 601 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29885 | 3.67 | 0 | 35.69 |
| Long 32K doc | 31,430 | 0.55840 | 1.75 | 0 | 22.55 |
| Overall | 54,957 | 0.87538 | 2.40 | 0 | 58.24 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 111.99 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 14.01 |
| 32768 | 19,115 | 6/6 | 19.36 |
| 65536 | 38,155 | 6/6 | 30.39 |
| 131072 | 72,325 | 6/6 | 48.23 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 77.41 | 77.19 | 5706 | 5/5 |
| prose | 58.35 | 37.38 | 2157 | 5/5 |
| structured | 104.86 | 6.96 | 693 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 53.72 | 58.57 | 0.43 |
| 2 | 76.73 | 42.23 | 0.58 |
| 4 | 107.25 | 31.06 | 1.12 |
| 8 | 142.77 | 22.08 | 2.17 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 32.41 | 7.32, 12.51, 14.66, 6.13 | 1.09 | True |
| 1 | 32.63 | 7.80, 13.07, 15.27, 6.64 | 1.10 | True |
| 2 | 32.76 | 7.20, 12.37, 14.53, 6.00 | 1.13 | True |
| 3 | 31.60 | 6.95, 12.12, 14.32, 5.75 | 1.15 | True |

Median measured wall time **32.63 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.05 | 3,992.63 | 0.22 | 36,782.43 | zero cached tokens reported |
| 32768 | 6.88 | 4,759.98 | 0.24 | 134,726.87 | zero cached tokens reported |
| 65536 | 13.36 | 4,907.16 | 0.26 | 249,525.02 | zero cached tokens reported |
| 131072 | 26.75 | 4,900.63 | 0.28 | 473,021.89 | zero cached tokens reported |
| 262144 | 54.51 | 4,809.45 | 0.33 | 799,170.78 | zero cached tokens reported |
