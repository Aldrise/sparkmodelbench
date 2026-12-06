# Qwen/Qwen4-35B-A3B-FP8 · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · vLLM + sfxnz sm_121 FP8 kernels (dflash2, sfxnz/Qwen4-35B-A3B-FP8-vLLM-DGX-Spark @ 2243eea)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `8077f15f3a45`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 14.10 | 991 |
| node-idempotency | True | True | 23.50 | 1805 |
| go-worker-pool | True | True | 72.70 | 3269 |
| go-transfer-ledger | True | True | 305.40 | 12832 |
| statement-redact | False | True | 36.90 | 1946 |
| stock-transfer | True | True | 11.40 | 812 |
| payment-recovery | True | True | 10.10 | 552 |
| ticket-routing | True | True | 3.30 | 166 |
| evidence-revisions | True | True | 4.80 | 241 |
| multilingual-evidence | True | True | 5.70 | 265 |
| long-context-retrieval | True | True | 3.60 | 51 |
| security-boundary | False | True | 15.50 | 786 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32019 | 3.74 | 0 | 10.13 |
| Long 32K doc | 31,466 | 0.61175 | 1.84 | 0 | 6.23 |
| Overall | 55,671 | 0.91977 | 2.51 | 0 | 16.36 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 103.13 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 9.41 |
| 32768 | 38,153 | 6/6 | 15.14 |
| 65536 | 76,233 | 6/6 | 27.58 |
| 131072 | 144,573 | 6/6 | 51.00 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 106.54 | 39.55 | 4195 | 4/5 |
| prose | 55.39 | 31.07 | 1712 | 5/5 |
| structured | 183.07 | 5.61 | 997 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 82.92 | 87.87 | 0.19 |
| 2 | 104.34 | 55.94 | 0.20 |
| 4 | 176.66 | 50.31 | 0.25 |
| 8 | 253.59 | 37.15 | 0.46 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 22.50 | 4.62, 6.00, 8.58, 8.82 | 1.20 | True |
| 1 | 22.96 | 4.60, 5.98, 8.56, 8.80 | 1.20 | True |
| 2 | 22.15 | 4.59, 5.98, 8.57, 8.80 | 1.20 | True |
| 3 | 23.53 | 4.58, 5.96, 8.57, 8.80 | 1.20 | True |

Median measured wall time **22.96 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.19 | 6,880.48 | 0.24 | 34,422.92 | zero cached tokens reported |
| 32768 | 5.07 | 6,457.85 | 0.29 | 112,526.31 | zero cached tokens reported |
| 65536 | 10.15 | 6,459.38 | 0.29 | 224,020.24 | zero cached tokens reported |
| 131072 | 20.76 | 6,313.99 | 0.27 | 489,003.47 | zero cached tokens reported |
| 262144 | 44.35 | 5,910.67 | 0.27 | 983,064.58 | zero cached tokens reported |
