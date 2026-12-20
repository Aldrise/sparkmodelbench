# nemochonk-nano · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles 6769908a80abbf0f7e3d32aed90f6f9a4c227c3e (M5)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `3876718536db`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 12.10 | 897 |
| node-idempotency | True | True | 21.90 | 1691 |
| go-worker-pool | True | True | 160.90 | 8775 |
| go-transfer-ledger | True | True | 147.20 | 8664 |
| statement-redact | False | True | 95.50 | 6205 |
| stock-transfer | True | True | 3.00 | 184 |
| payment-recovery | False | True | 8.00 | 529 |
| ticket-routing | True | True | 2.30 | 165 |
| evidence-revisions | True | True | 3.10 | 204 |
| multilingual-evidence | True | True | 3.20 | 204 |
| long-context-retrieval | True | True | 3.30 | 91 |
| security-boundary | True | True | 10.20 | 675 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,665 | 1.44077 | 4.22 | 0 | 11.66 |
| Long 32K doc | 29,672 | 0.64841 | 1.91 | 0 | 8.05 |
| Overall | 52,337 | 0.99154 | 2.70 | 0 | 19.71 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 61.26 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 7.82 |
| 32768 | 19,100 | 6/6 | 10.87 |
| 65536 | 38,140 | 6/6 | 16.43 |
| 131072 | 72,310 | 6/6 | 26.14 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 74.67 | 65.84 | 4832 | 5/5 |
| prose | 76.20 | 27.46 | 2102 | 5/5 |
| structured | 119.25 | 8.05 | 943 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 65.74 | 69.18 | 0.17 |
| 2 | 98.29 | 51.46 | 0.18 |
| 4 | 155.58 | 41.27 | 0.20 |
| 8 | 242.94 | 33.19 | 0.25 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 27.58 | 2.82, 4.26, 6.86, 12.20 | 0.35 | True |
| 1 | 27.34 | 2.80, 4.22, 6.80, 12.14 | 0.34 | True |
| 2 | 27.17 | 2.82, 4.27, 6.87, 12.22 | 0.35 | True |
| 3 | 27.19 | 2.81, 4.26, 6.87, 12.23 | 0.35 | True |

Median measured wall time **27.19 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.18 | 6,924.78 | 0.13 | 61,186.38 | zero cached tokens reported |
| 32768 | 4.38 | 7,482.32 | 0.14 | 235,115.16 | zero cached tokens reported |
| 65536 | 8.82 | 7,433.77 | 0.15 | 442,156.54 | zero cached tokens reported |
| 131072 | 18.47 | 7,098.00 | 0.16 | 815,509.82 | zero cached tokens reported |
| 262144 | 41.92 | 6,252.90 | 0.20 | 1,336,174.12 | zero cached tokens reported |
