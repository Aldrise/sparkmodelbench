# qwen4-35b-a3b-nvfp4 · SparkModelBench

1x NVIDIA DGX Spark (GB10, sm_121, 128 GB unified LPDDR5X) · Tortoise (qwen4-engine v0.1.14 @ eaa3688, native Rust + CUDA 13.0 sm_121)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `da3486cad23d`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 13.90 | 1246 |
| node-idempotency | True | True | 25.90 | 2473 |
| go-worker-pool | False | True | 60.60 | 3135 |
| go-transfer-ledger | True | True | 69.80 | 4113 |
| statement-redact | False | False | 103.20 | 8375 |
| stock-transfer | True | True | 7.70 | 573 |
| payment-recovery | True | True | 7.10 | 607 |
| ticket-routing | True | True | 3.30 | 224 |
| evidence-revisions | True | True | 4.50 | 371 |
| multilingual-evidence | True | True | 3.80 | 304 |
| long-context-retrieval | True | True | 4.90 | 84 |
| security-boundary | False | True | 9.40 | 716 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32616 | 3.77 | 0 | 27.21 |
| Long 32K doc | 31,466 | 0.61763 | 1.85 | 0 | 30.41 |
| Overall | 55,671 | 0.92569 | 2.52 | 0 | 57.62 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 371.78 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 26.36 |
| 32768 | 38,153 | 6/6 | 49.93 |
| 65536 | 76,233 | 6/6 | 99.34 |
| 131072 | 144,573 | 6/6 | 196.15 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 122.12 | 53.11 | 6461 | 4/5 |
| prose | 77.21 | 22.14 | 1678 | 5/5 |
| structured | 184.98 | 5.47 | 996 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 102.76 | 110.16 | 0.12 |
| 2 | 101.87 | 55.24 | 0.20 |
| 4 | 159.06 | 42.03 | 0.31 |
| 8 | 211.51 | 29.27 | 0.45 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 33.21 | 5.11, 11.74, 15.52, 5.06 | 0.57 | True |
| 1 | 33.57 | 5.06, 12.55, 16.21, 5.51 | 0.99 | True |
| 2 | 33.25 | 4.93, 12.09, 16.07, 5.35 | 0.87 | True |
| 3 | 31.49 | 4.91, 11.50, 15.04, 4.86 | 0.56 | True |

Median measured wall time **33.25 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.65 | 4,969.28 | 0.02 | 358,888.99 | zero cached tokens reported |
| 32768 | 6.54 | 5,010.62 | 0.03 | 1,167,242.55 | zero cached tokens reported |
| 65536 | 13.35 | 4,909.17 | 0.03 | 1,980,478.08 | zero cached tokens reported |
| 131072 | 27.91 | 4,695.93 | 0.04 | 3,199,453.22 | zero cached tokens reported |
| 262144 | 61.45 | 4,265.98 | 0.06 | 4,669,469.18 | zero cached tokens reported |
