# nemochonk-nano-95b-a7b-preview · SparkModelBench

1x NVIDIA DGX Spark (GB10, sm_121, 128 GB unified LPDDR5X) · Tortoise (v0.1.31, native Rust + CUDA 13.0 sm_121)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `8efa24774315`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 16.20 | 1082 |
| node-idempotency | True | True | 25.60 | 1754 |
| go-worker-pool | True | True | 174.00 | 8785 |
| go-transfer-ledger | True | True | 147.10 | 8152 |
| statement-redact | False | True | 167.00 | 10024 |
| stock-transfer | True | True | 2.60 | 167 |
| payment-recovery | True | True | 9.30 | 624 |
| ticket-routing | True | True | 2.10 | 118 |
| evidence-revisions | True | True | 2.90 | 191 |
| multilingual-evidence | True | True | 3.00 | 200 |
| long-context-retrieval | True | True | 4.90 | 87 |
| security-boundary | True | True | 6.70 | 455 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,711 | 1.45496 | 4.28 | 0 | 21.47 |
| Long 32K doc | 29,673 | 0.65032 | 1.92 | 0 | 15.08 |
| Overall | 52,384 | 0.99917 | 2.72 | 0 | 36.55 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 232.24 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 18.92 |
| 32768 | 19,100 | 6/6 | 33.55 |
| 65536 | 38,140 | 6/6 | 62.25 |
| 131072 | 72,310 | 6/6 | 117.52 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 73.06 | 56.06 | 4194 | 5/5 |
| prose | 63.40 | 23.08 | 1639 | 5/5 |
| structured | 81.62 | 11.63 | 940 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 70.24 | 72.81 | 0.14 |
| 2 | 102.63 | 55.04 | 0.21 |
| 4 | 159.15 | 44.03 | 0.49 |
| 8 | 219.70 | 29.46 | 0.60 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 29.19 | 3.87, 7.83, 11.99, 15.75 | 1.98 | True |
| 1 | 28.69 | 3.78, 7.74, 11.90, 15.66 | 1.98 | True |
| 2 | 28.71 | 3.78, 7.73, 11.89, 15.64 | 1.97 | True |
| 3 | 29.31 | 3.79, 7.73, 11.89, 15.63 | 1.97 | True |

Median measured wall time **28.71 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.92 | 4,264.85 | 0.00 | 2,140,580.09 | zero cached tokens reported |
| 32768 | 7.81 | 4,194.49 | 0.01 | 7,151,462.24 | zero cached tokens reported |
| 65536 | 16.12 | 4,066.45 | 0.01 | 9,039,448.28 | zero cached tokens reported |
| 131072 | 33.93 | 3,862.95 | 0.01 | 11,179,802.12 | zero cached tokens reported |
| 262144 | 76.07 | 3,446.20 | 0.02 | 15,129,220.29 | zero cached tokens reported |
