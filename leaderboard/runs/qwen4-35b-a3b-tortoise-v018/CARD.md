# qwen4-35b-a3b-nvfp4 · SparkModelBench

1x NVIDIA DGX Spark (GB10, sm_121, 128 GB unified LPDDR5X) · Tortoise (qwen4-engine v0.1.8 @ 0a48fd2, native Rust + CUDA 13.0 sm_121)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `41c5534d540a`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 13.90 | 979 |
| node-idempotency | True | True | 67.60 | 6470 |
| go-worker-pool | True | True | 112.20 | 6829 |
| go-transfer-ledger | False | False | 119.10 | 8433 |
| statement-redact | False | False | 164.60 | 11692 |
| stock-transfer | True | True | 7.80 | 421 |
| payment-recovery | True | True | 12.20 | 687 |
| ticket-routing | True | True | 5.80 | 369 |
| evidence-revisions | True | True | 7.10 | 379 |
| multilingual-evidence | True | True | 5.90 | 319 |
| long-context-retrieval | True | True | 5.20 | 51 |
| security-boundary | False | True | 17.10 | 1228 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32614 | 3.77 | 0 | 32.87 |
| Long 32K doc | 31,466 | 0.61609 | 1.85 | 0 | 33.91 |
| Overall | 55,671 | 0.92482 | 2.52 | 0 | 66.78 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 396.60 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 28.43 |
| 32768 | 38,153 | 6/6 | 53.13 |
| 65536 | 76,233 | 6/6 | 106.00 |
| 131072 | 144,573 | 6/6 | 209.04 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 110.56 | 46.70 | 5268 | 4/5 |
| prose | 74.65 | 19.52 | 1429 | 5/5 |
| structured | 170.22 | 5.08 | 797 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 94.75 | 105.12 | 0.28 |
| 2 | 99.82 | 54.57 | 0.34 |
| 4 | 147.35 | 40.54 | 0.66 |
| 8 | 181.75 | 24.36 | 0.79 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 32.48 | 5.82, 14.80, 19.31, 6.70 | 0.76 | True |
| 1 | 32.83 | 5.36, 14.61, 19.51, 6.24 | 0.98 | True |
| 2 | 33.35 | 5.84, 15.33, 19.97, 6.96 | 0.96 | True |
| 3 | 32.16 | 5.54, 14.49, 18.93, 6.39 | 0.75 | True |

Median measured wall time **32.83 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.79 | 4,577.40 | 0.02 | 368,411.59 | zero cached tokens reported |
| 32768 | 6.96 | 4,706.02 | 0.03 | 1,255,382.73 | zero cached tokens reported |
| 65536 | 14.51 | 4,517.48 | 0.03 | 2,302,497.98 | zero cached tokens reported |
| 131072 | 29.76 | 4,404.28 | 0.04 | 3,381,456.06 | zero cached tokens reported |
| 262144 | 64.75 | 4,048.76 | 0.06 | 4,593,215.59 | zero cached tokens reported |
