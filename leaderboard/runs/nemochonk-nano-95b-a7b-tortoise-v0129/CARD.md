# nemochonk-nano-95b-a7b-preview · SparkModelBench

1x NVIDIA DGX Spark (GB10, sm_121, 128 GB unified LPDDR5X) · Tortoise (v0.1.29, native Rust + CUDA 13.0 sm_121)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `fba343e4b6a2`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 17.90 | 1057 |
| node-idempotency | True | True | 31.60 | 1925 |
| go-worker-pool | True | True | 176.20 | 7701 |
| go-transfer-ledger | True | True | 156.70 | 7542 |
| statement-redact | False | True | 209.20 | 10565 |
| stock-transfer | True | True | 3.30 | 197 |
| payment-recovery | False | True | 9.20 | 540 |
| ticket-routing | True | True | 2.40 | 130 |
| evidence-revisions | True | True | 3.10 | 187 |
| multilingual-evidence | True | True | 3.00 | 179 |
| long-context-retrieval | True | True | 6.10 | 121 |
| security-boundary | True | True | 9.50 | 535 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,711 | 1.45453 | 4.28 | 0 | 21.09 |
| Long 32K doc | 29,673 | 0.64941 | 1.91 | 0 | 15.21 |
| Overall | 52,384 | 0.99847 | 2.71 | 0 | 36.31 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 283.80 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 19.83 |
| 32768 | 19,100 | 6/6 | 35.80 |
| 65536 | 38,140 | 6/6 | 71.75 |
| 131072 | 72,310 | 6/6 | 156.42 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 62.92 | 77.55 | 4830 | 5/5 |
| prose | 55.66 | 22.85 | 1259 | 5/5 |
| structured | 70.82 | 13.39 | 941 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 59.38 | 61.19 | 0.14 |
| 2 | 99.97 | 52.11 | 0.21 |
| 4 | 158.42 | 42.70 | 0.31 |
| 8 | 206.02 | 28.26 | 0.53 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 30.02 | 3.96, 7.71, 11.37, 14.61 | 2.01 | True |
| 1 | 30.01 | 3.92, 7.68, 11.36, 14.61 | 2.02 | True |
| 2 | 30.13 | 3.93, 7.71, 11.37, 14.63 | 2.03 | True |
| 3 | 30.60 | 3.93, 7.70, 11.36, 14.62 | 2.02 | True |

Median measured wall time **30.13 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.97 | 4,151.79 | 0.00 | 2,888,575.46 | zero cached tokens reported |
| 32768 | 8.60 | 3,808.93 | 0.00 | 9,064,453.66 | zero cached tokens reported |
| 65536 | 20.63 | 3,176.97 | 0.00 | 18,434,880.45 | zero cached tokens reported |
| 131072 | 56.07 | 2,337.48 | 0.01 | 15,378,622.55 | zero cached tokens reported |
| 262144 | 180.33 | 1,453.70 | 0.02 | 14,745,415.68 | zero cached tokens reported |
