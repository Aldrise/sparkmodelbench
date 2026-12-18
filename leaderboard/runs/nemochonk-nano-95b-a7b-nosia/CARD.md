# mistralai/NemoChonk-Nano-95B-A7B-Preview · SparkModelBench

One NVIDIA DGX Spark GB10, 128 GB unified LPDDR5X, Linux ARM64, CUDA 13.0 · Nosia NemoChonk v7.1, Rust/CUDA, FP4 mode, DSA, continuous batching

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `a569d6d688ce`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 13.40 | 1029 |
| node-idempotency | True | True | 25.80 | 2093 |
| go-worker-pool | True | True | 193.70 | 12181 |
| go-transfer-ledger | True | True | 134.00 | 8122 |
| statement-redact | False | True | 79.30 | 5389 |
| stock-transfer | True | True | 3.70 | 228 |
| payment-recovery | False | True | 5.80 | 419 |
| ticket-routing | True | True | 2.10 | 138 |
| evidence-revisions | True | True | 2.90 | 213 |
| multilingual-evidence | True | True | 2.60 | 187 |
| long-context-retrieval | True | True | 3.90 | 73 |
| security-boundary | True | True | 4.70 | 359 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,711 | 1.49959 | 4.48 | 0 | 10.93 |
| Long 32K doc | 29,673 | 0.67549 | 1.97 | 0 | 7.55 |
| Overall | 52,384 | 1.03278 | 2.81 | 0 | 18.48 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 82.78 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 9.20 |
| 32768 | 19,100 | 6/6 | 12.96 |
| 65536 | 38,140 | 6/6 | 22.37 |
| 131072 | 72,310 | 6/6 | 38.25 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 84.42 | 57.51 | 4856 | 5/5 |
| prose | 80.75 | 30.09 | 2418 | 5/5 |
| structured | 111.66 | 8.63 | 945 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 74.68 | 78.39 | 0.17 |
| 2 | 98.92 | 53.04 | 0.32 |
| 4 | 130.69 | 36.28 | 0.61 |
| 8 | 171.55 | 23.67 | 1.16 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 26.39 | 3.08, 5.44, 7.88, 10.41 | 0.85 | True |
| 1 | 26.22 | 3.08, 5.40, 7.84, 10.36 | 0.85 | True |
| 2 | 26.22 | 3.09, 5.45, 7.88, 10.41 | 0.85 | True |
| 3 | 26.44 | 3.09, 5.47, 7.89, 10.41 | 0.85 | True |

Median measured wall time **26.22 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.55 | 5,285.32 | 0.00 | 6,430,141.29 | zero cached tokens reported |
| 32768 | 6.60 | 4,962.18 | 0.00 | 12,383,975.81 | zero cached tokens reported |
| 65536 | 14.48 | 4,526.93 | 0.00 | 16,027,390.56 | zero cached tokens reported |
| 131072 | 33.32 | 3,933.92 | 0.01 | 18,843,013.23 | zero cached tokens reported |
| 262144 | 83.64 | 3,134.34 | 0.01 | 21,914,729.98 | zero cached tokens reported |
