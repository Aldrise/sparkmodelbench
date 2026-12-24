# nemochonk-nano-95b · SparkModelBench

1x NVIDIA DGX Spark (GB10, sm_121, 128 GB unified LPDDR5X) · Tortoise (v0.1.33, native Rust + CUDA 13.0 sm_121)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `02b4579ab65f`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 15.50 | 1154 |
| node-idempotency | True | True | 24.50 | 1865 |
| go-worker-pool | True | True | 171.40 | 9327 |
| go-transfer-ledger | True | True | 157.60 | 9045 |
| statement-redact | True | True | 154.50 | 10150 |
| stock-transfer | True | True | 2.30 | 160 |
| payment-recovery | True | True | 6.20 | 439 |
| ticket-routing | True | True | 1.90 | 117 |
| evidence-revisions | True | True | 2.30 | 192 |
| multilingual-evidence | True | True | 2.70 | 201 |
| long-context-retrieval | True | True | 4.30 | 87 |
| security-boundary | True | True | 6.00 | 469 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,711 | 1.45365 | 4.28 | 0 | 19.32 |
| Long 32K doc | 29,673 | 0.64833 | 1.91 | 0 | 13.54 |
| Overall | 52,384 | 0.99748 | 2.71 | 0 | 32.86 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 198.88 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 16.22 |
| 32768 | 19,100 | 6/6 | 28.25 |
| 65536 | 38,140 | 6/6 | 53.57 |
| 131072 | 72,310 | 6/6 | 100.84 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 76.94 | 63.95 | 4744 | 5/5 |
| prose | 70.12 | 19.04 | 1330 | 5/5 |
| structured | 108.36 | 8.83 | 935 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 70.52 | 73.81 | 0.17 |
| 2 | 117.99 | 64.64 | 0.20 |
| 4 | 179.84 | 49.02 | 0.48 |
| 8 | 239.80 | 33.48 | 0.56 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 26.57 | 3.29, 6.60, 10.08, 13.41 | 1.70 | True |
| 1 | 26.14 | 3.26, 6.58, 10.08, 13.40 | 1.69 | True |
| 2 | 26.54 | 3.25, 6.54, 10.03, 13.34 | 1.69 | True |
| 3 | 25.93 | 3.25, 6.55, 10.03, 13.34 | 1.69 | True |

Median measured wall time **26.14 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.65 | 4,973.66 | 0.00 | 3,143,514.96 | zero cached tokens reported |
| 32768 | 6.71 | 4,883.04 | 0.00 | 7,986,351.45 | zero cached tokens reported |
| 65536 | 13.92 | 4,707.82 | 0.01 | 12,386,316.39 | zero cached tokens reported |
| 131072 | 29.55 | 4,435.41 | 0.01 | 14,424,122.37 | zero cached tokens reported |
| 262144 | 66.23 | 3,958.02 | 0.02 | 15,815,625.94 | zero cached tokens reported |
