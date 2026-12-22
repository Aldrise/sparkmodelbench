# deepseek-v4.1-flash-1214 · SparkModelBench

4x NVIDIA DGX Spark (GB10, 128 GB unified LPDDR5X each, 512 GB total) · knapcio/ds41-fast v0.15.0 (CUDA 13.5.79, libcublasLt 13.11.0.59)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `7db91d665a6b`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 11.10 | 1273 |
| node-idempotency | True | True | 18.70 | 2474 |
| go-worker-pool | True | True | 88.90 | 6908 |
| go-transfer-ledger | True | True | 66.40 | 5569 |
| statement-redact | False | False | 83.70 | 8724 |
| stock-transfer | True | True | 3.50 | 386 |
| payment-recovery | False | True | 6.20 | 726 |
| ticket-routing | True | True | 2.40 | 199 |
| evidence-revisions | True | True | 2.20 | 258 |
| multilingual-evidence | True | True | 2.70 | 308 |
| long-context-retrieval | True | True | 1.80 | 98 |
| security-boundary | True | True | 6.70 | 631 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29618 | 3.66 | 0 | 16.09 |
| Long 32K doc | 31,430 | 0.55353 | 1.74 | 0 | 5.04 |
| Overall | 54,957 | 0.87145 | 2.39 | 0 | 21.13 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 49.07 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 7.60 |
| 32768 | 19,115 | 6/6 | 10.67 |
| 65536 | 38,155 | 6/6 | 13.45 |
| 131072 | 72,325 | 6/6 | 17.35 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 136.82 | 36.98 | 5155 | 5/5 |
| prose | 84.29 | 22.26 | 1959 | 5/5 |
| structured | 187.14 | 2.57 | 456 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 103.77 | 112.85 | 0.21 |
| 2 | 135.50 | 74.50 | 0.24 |
| 4 | 208.65 | 56.87 | 0.33 |
| 8 | 301.02 | 40.72 | 0.35 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 13.86 | 1.13, 1.21, 1.34, 1.46 | 1.17 | True |
| 1 | 14.09 | 1.08, 1.15, 1.27, 1.41 | 1.19 | True |
| 2 | 13.54 | 1.09, 1.16, 1.28, 1.39 | 1.17 | True |
| 3 | 13.44 | 1.07, 1.15, 1.25, 1.36 | 1.17 | True |

Median measured wall time **13.54 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.67 | 12,317.82 | 0.01 | 1,746,695.10 | zero cached tokens reported |
| 32768 | 1.91 | 17,143.15 | 0.01 | 3,365,998.97 | zero cached tokens reported |
| 65536 | 3.69 | 17,736.22 | 0.02 | 3,957,726.92 | zero cached tokens reported |
| 131072 | 7.29 | 17,985.72 | 0.03 | 5,154,429.98 | zero cached tokens reported |
| 262144 | 14.99 | 17,486.15 | 0.04 | 6,811,588.93 | zero cached tokens reported |
