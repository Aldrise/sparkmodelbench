# deepseek-v4.1-flash-1214 · SparkModelBench

4x NVIDIA DGX Spark (GB10, 128 GB unified memory each, 512 GB total) · knapcio/ds41-fast v0.6.0 @ 0c66a2e (libds41_fast.so sm_121a + ds41-serve Rust 1.85, exact cluster.conf.example v0.6 lossless env, with zero-copy Direct-MR 2-wave dual-rail switchless-ring transport adapter and zero compute/kernel changes)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `dsv41-1214-tp4-20261216` · suite `e33ab41416b5`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 13.30 | 1054 |
| node-idempotency | True | True | 26.10 | 2041 |
| go-worker-pool | True | True | 72.30 | 3998 |
| go-transfer-ledger | True | True | 89.40 | 5702 |
| statement-redact | False | False | 119.10 | 8713 |
| stock-transfer | True | True | 6.60 | 395 |
| payment-recovery | False | True | 11.00 | 688 |
| ticket-routing | True | True | 4.50 | 194 |
| evidence-revisions | True | True | 3.50 | 258 |
| multilingual-evidence | True | True | 4.30 | 308 |
| long-context-retrieval | True | True | 2.40 | 99 |
| security-boundary | True | True | 9.40 | 568 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 102.57 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 12.22 |
| 32768 | 19,115 | 6/6 | 17.65 |
| 65536 | 38,155 | 6/6 | 29.88 |
| 131072 | 72,325 | 6/6 | 42.82 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 90.25 | 54.89 | 4894 | 5/5 |
| prose | 57.99 | 33.19 | 1632 | 5/5 |
| structured | 133.66 | 5.20 | 684 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 69.60 | 74.12 | 0.23 |
| 2 | 90.95 | 48.24 | 0.30 |
| 4 | 126.08 | 33.31 | 0.44 |
| 8 | 217.68 | 28.49 | 0.38 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 17.77 | 1.38, 1.83, 2.69, 3.11 | — | False |
| 1 | 20.82 | 1.29, 1.66, 2.11, 2.48 | — | False |
| 2 | 17.58 | 1.30, 1.67, 2.08, 2.52 | 0.07 | False |
| 3 | 17.91 | 1.32, 1.77, 2.21, 2.64 | — | False |
