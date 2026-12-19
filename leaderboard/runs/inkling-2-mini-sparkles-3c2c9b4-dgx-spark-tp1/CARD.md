# inkling-2-mini · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles 3c2c9b4628c88e826a36e68ae92cf9136592bd54 (Inkling-2-Mini)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `dd327023bab0`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 10.80 | 1035 |
| node-idempotency | True | True | 24.10 | 2311 |
| go-worker-pool | True | True | 68.70 | 4287 |
| go-transfer-ledger | True | True | 72.20 | 3997 |
| statement-redact | False | False | 48.20 | 677 |
| stock-transfer | True | True | 3.30 | 266 |
| payment-recovery | True | True | 4.20 | 369 |
| ticket-routing | True | True | 2.80 | 166 |
| evidence-revisions | True | True | 4.50 | 409 |
| multilingual-evidence | True | True | 4.50 | 410 |
| long-context-retrieval | True | True | 7.90 | 257 |
| security-boundary | True | True | 9.00 | 460 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 29,490 | 1.09306 | 2.98 | 0 | 13.91 |
| Long 32K doc | 42,107 | 0.44087 | 1.55 | 0 | 16.61 |
| Overall | 71,597 | 0.70950 | 2.03 | 0 | 30.52 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 340.41 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,584 | 6/6 | 27.40 |
| 32768 | 19,104 | 6/6 | 44.75 |
| 65536 | 38,144 | 6/6 | 88.09 |
| 131072 | 72,314 | 6/6 | 180.17 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 89.94 | 40.95 | 3689 | 5/5 |
| prose | 43.76 | 26.84 | 1151 | 5/5 |
| structured | 157.59 | 6.58 | 1013 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 60.08 | 62.40 | 0.17 |
| 2 | 87.65 | 47.46 | 0.19 |
| 4 | 140.30 | 37.19 | 0.24 |
| 8 | 213.68 | 28.50 | 0.33 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 39.08 | 6.35, 9.89, 14.71, 21.12 | 0.10 | False |
| 1 | 37.95 | 6.30, 9.83, 14.65, 21.11 | 0.10 | False |
| 2 | 38.33 | 6.33, 9.88, 14.75, 21.22 | 0.10 | False |
| 3 | 39.28 | 6.30, 9.85, 14.72, 21.15 | 0.09 | False |

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.54 | 3,231.53 | 0.10 | 80,225.63 | zero cached tokens reported |
| 32768 | 10.91 | 3,002.70 | 0.14 | 238,297.13 | zero cached tokens reported |
| 65536 | 24.72 | 2,651.12 | 0.18 | 364,157.67 | zero cached tokens reported |
| 131072 | 60.18 | 2,177.99 | 0.28 | 470,529.11 | zero cached tokens reported |
| 262144 | 162.32 | 1,615.02 | 0.48 | 545,499.19 | zero cached tokens reported |
