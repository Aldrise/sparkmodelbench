# nemochonk-nano-95b-a7b-preview · SparkModelBench

1x NVIDIA DGX Spark (GB10, sm_121, 128 GB unified LPDDR5X) · Tortoise (v0.1.30, native Rust + CUDA 13.0 sm_121)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `8f6e76375c65`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 12.60 | 884 |
| node-idempotency | True | True | 45.50 | 3001 |
| go-worker-pool | True | True | 160.70 | 7770 |
| go-transfer-ledger | True | True | 145.40 | 7997 |
| statement-redact | False | True | 173.00 | 10061 |
| stock-transfer | True | True | 2.50 | 161 |
| payment-recovery | False | True | 6.00 | 416 |
| ticket-routing | True | True | 2.10 | 118 |
| evidence-revisions | True | True | 2.90 | 191 |
| multilingual-evidence | True | True | 3.00 | 200 |
| long-context-retrieval | True | True | 5.10 | 89 |
| security-boundary | True | True | 6.50 | 477 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,711 | 1.45467 | 4.28 | 0 | 21.15 |
| Long 32K doc | 29,673 | 0.64998 | 1.92 | 0 | 14.57 |
| Overall | 52,384 | 0.99885 | 2.72 | 0 | 35.72 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 238.49 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 18.95 |
| 32768 | 19,100 | 6/6 | 33.41 |
| 65536 | 38,140 | 6/6 | 64.27 |
| 131072 | 72,310 | 6/6 | 121.86 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 74.37 | 50.86 | 3871 | 5/5 |
| prose | 65.71 | 21.36 | 1405 | 5/5 |
| structured | 82.34 | 11.50 | 939 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 70.47 | 73.09 | 0.14 |
| 2 | 105.95 | 56.90 | 0.21 |
| 4 | 165.53 | 44.97 | 0.47 |
| 8 | 215.07 | 29.97 | 0.59 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 30.30 | 3.82, 7.85, 12.14, 16.11 | 1.99 | True |
| 1 | 30.24 | 3.79, 7.83, 12.11, 15.92 | 1.98 | True |
| 2 | 29.97 | 3.78, 7.79, 12.05, 15.85 | 1.98 | True |
| 3 | 29.99 | 3.79, 7.81, 12.09, 15.88 | 1.99 | True |

Median measured wall time **29.99 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.92 | 4,258.76 | 0.00 | 4,457,018.50 | zero cached tokens reported |
| 32768 | 7.82 | 4,191.57 | 0.00 | 9,542,224.81 | zero cached tokens reported |
| 65536 | 16.11 | 4,068.96 | 0.01 | 13,826,160.34 | zero cached tokens reported |
| 131072 | 33.95 | 3,860.46 | 0.01 | 15,542,748.72 | zero cached tokens reported |
| 262144 | 75.04 | 3,493.43 | 0.02 | 16,878,758.61 | zero cached tokens reported |
