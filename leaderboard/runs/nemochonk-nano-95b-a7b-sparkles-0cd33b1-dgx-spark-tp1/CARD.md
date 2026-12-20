# nemochonk-nano · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles 0cd33b1d15d269c6722a0bfaf2c48c2d39bd06db (v2.2.0, M5 R5 MSE-NVFP4)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `f0c5f848e64a`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 13.60 | 1166 |
| node-idempotency | True | True | 20.10 | 1719 |
| go-worker-pool | True | True | 174.80 | 12038 |
| go-transfer-ledger | True | True | 89.20 | 5516 |
| statement-redact | False | True | 48.60 | 3486 |
| stock-transfer | True | True | 2.50 | 196 |
| payment-recovery | False | True | 7.10 | 580 |
| ticket-routing | True | True | 1.80 | 135 |
| evidence-revisions | True | True | 2.40 | 193 |
| multilingual-evidence | True | True | 2.40 | 184 |
| long-context-retrieval | True | True | 3.10 | 90 |
| security-boundary | True | True | 6.80 | 523 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,665 | 1.45197 | 4.27 | 0 | 11.84 |
| Long 32K doc | 29,672 | 0.65310 | 1.92 | 0 | 8.27 |
| Overall | 52,337 | 0.99906 | 2.72 | 0 | 20.11 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 130.49 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 11.37 |
| 32768 | 19,100 | 6/6 | 19.29 |
| 65536 | 38,140 | 6/6 | 35.59 |
| 131072 | 72,310 | 6/6 | 64.24 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 87.50 | 52.27 | 4744 | 5/5 |
| prose | 88.99 | 28.34 | 2484 | 5/5 |
| structured | 133.39 | 7.35 | 945 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 76.71 | 81.72 | 0.15 |
| 2 | 115.77 | 60.27 | 0.16 |
| 4 | 172.60 | 47.96 | 0.33 |
| 8 | 269.92 | 36.09 | 0.24 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 20.38 | 2.80, 4.08, 5.42, 6.14 | 0.63 | True |
| 1 | 20.57 | 2.76, 4.02, 5.34, 6.02 | 0.63 | True |
| 2 | 20.76 | 2.76, 4.03, 5.37, 6.07 | 0.63 | True |
| 3 | 20.52 | 2.78, 4.05, 5.40, 6.08 | 0.62 | True |

Median measured wall time **20.57 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.05 | 7,821.41 | 0.03 | 317,580.93 | zero cached tokens reported |
| 32768 | 4.12 | 7,944.03 | 0.03 | 1,066,215.47 | zero cached tokens reported |
| 65536 | 8.48 | 7,731.98 | 0.04 | 1,663,181.40 | zero cached tokens reported |
| 131072 | 19.91 | 6,582.08 | 0.06 | 2,396,942.38 | zero cached tokens reported |
| 262144 | 42.46 | 6,173.85 | 0.09 | 2,901,941.68 | zero cached tokens reported |
