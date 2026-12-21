# nemochonk-nano · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles v3.6.0 (7e3e31322139097b26e4a5a12b81c48b375d2686, M5 Wave 20.1 Dual-Resident Prefill MXFP8 + R5 MSE-NVFP4)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `a0ecc1c19817`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 9.00 | 839 |
| node-idempotency | True | True | 19.80 | 1819 |
| go-worker-pool | True | True | 114.40 | 6773 |
| go-transfer-ledger | True | True | 119.30 | 8509 |
| statement-redact | False | True | 58.30 | 4622 |
| stock-transfer | True | True | 2.50 | 210 |
| payment-recovery | False | True | 6.90 | 620 |
| ticket-routing | True | True | 1.70 | 138 |
| evidence-revisions | True | True | 2.30 | 194 |
| multilingual-evidence | True | True | 2.20 | 180 |
| long-context-retrieval | True | True | 2.80 | 91 |
| security-boundary | True | True | 5.50 | 441 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,711 | 1.45710 | 4.29 | 0 | 11.59 |
| Long 32K doc | 29,673 | 0.65245 | 1.92 | 0 | 7.82 |
| Overall | 52,384 | 1.00130 | 2.72 | 0 | 19.40 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 118.88 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 10.34 |
| 32768 | 19,100 | 6/6 | 17.34 |
| 65536 | 38,140 | 6/6 | 32.36 |
| 131072 | 72,310 | 6/6 | 58.84 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 96.09 | 51.49 | 4935 | 5/5 |
| prose | 97.11 | 21.52 | 2114 | 5/5 |
| structured | 148.02 | 6.51 | 938 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 82.38 | 86.20 | 0.15 |
| 2 | 128.13 | 66.84 | 0.16 |
| 4 | 200.50 | 53.79 | 0.18 |
| 8 | 293.47 | 38.73 | 0.23 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 17.72 | 2.52, 3.56, 4.90, 5.43 | 0.69 | True |
| 1 | 17.23 | 2.51, 3.57, 4.68, 5.21 | 0.56 | True |
| 2 | 17.67 | 2.51, 3.68, 4.78, 5.32 | 0.61 | True |
| 3 | 17.56 | 2.53, 3.59, 4.68, 5.19 | 0.55 | True |

Median measured wall time **17.56 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.96 | 8,503.80 | 0.00 | 1,940,772.33 | zero cached tokens reported |
| 32768 | 3.81 | 8,603.79 | 0.01 | 3,188,168.90 | zero cached tokens reported |
| 65536 | 7.83 | 8,375.43 | 0.02 | 3,472,657.91 | zero cached tokens reported |
| 131072 | 16.48 | 7,951.44 | 0.03 | 3,997,316.25 | zero cached tokens reported |
| 262144 | 39.43 | 6,647.65 | 0.07 | 4,026,851.41 | zero cached tokens reported |
