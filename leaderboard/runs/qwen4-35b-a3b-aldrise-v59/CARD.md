# Qwen/Qwen4-35B-A3B · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB unified LPDDR5x) · ALDRISE Engine V5.9 (Q4-DSpark-16 96K + Dual-SAM v2.1, 0-TV)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `f962fdbdaf00`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 4.90 | 894 |
| node-idempotency | True | True | 8.60 | 1774 |
| go-worker-pool | True | True | 36.70 | 2277 |
| go-transfer-ledger | True | True | 59.30 | 4522 |
| statement-redact | False | True | 50.30 | 6610 |
| stock-transfer | True | True | 2.30 | 347 |
| payment-recovery | True | True | 5.40 | 843 |
| ticket-routing | True | True | 2.00 | 274 |
| evidence-revisions | True | True | 2.30 | 301 |
| multilingual-evidence | True | True | 2.20 | 312 |
| long-context-retrieval | True | True | 2.90 | 97 |
| security-boundary | False | True | 9.50 | 1148 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32708 | 3.77 | 0 | 9.67 |
| Long 32K doc | 31,466 | 0.61691 | 1.85 | 0 | 7.59 |
| Overall | 55,671 | 0.92568 | 2.52 | 0 | 17.26 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 105.89 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 16.85 |
| 32768 | 38,153 | 6/6 | 14.11 |
| 65536 | 76,233 | 6/6 | 26.94 |
| 131072 | 144,573 | 6/6 | 47.99 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 228.63 | 12.69 | 2754 | 5/5 |
| prose | 121.20 | 11.41 | 1371 | 5/5 |
| structured | 416.26 | 2.70 | 1011 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 175.68 | 191.00 | 0.10 |
| 2 | 215.86 | 122.14 | 0.17 |
| 4 | 304.96 | 92.90 | 0.47 |
| 8 | 433.63 | 69.46 | 0.65 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 17.75 | 2.35, 3.92, 5.56, 7.29 | 0.61 | True |
| 1 | 17.08 | 2.38, 3.97, 5.57, 7.37 | 0.82 | True |
| 2 | 17.17 | 2.40, 3.94, 5.57, 7.24 | 0.55 | True |
| 3 | 17.37 | 2.42, 3.99, 5.59, 7.52 | 0.51 | True |

Median measured wall time **17.17 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.04 | 7,884.41 | 0.02 | 513,959.47 | zero cached tokens reported |
| 32768 | 4.11 | 7,974.72 | 0.02 | 1,888,210.21 | zero cached tokens reported |
| 65536 | 8.36 | 7,835.74 | 0.02 | 3,338,563.42 | zero cached tokens reported |
| 131072 | 17.22 | 7,613.27 | 0.03 | 5,099,085.78 | zero cached tokens reported |
| 262144 | 37.10 | 7,065.33 | 0.03 | 7,889,962.38 | zero cached tokens reported |
