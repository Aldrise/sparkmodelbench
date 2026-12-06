# Qwen/Qwen4-35B-A3B-FP8 · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · vLLM + sfxnz sm_121 FP8 kernels (mtp, sfxnz/Qwen4-35B-A3B-FP8-vLLM-DGX-Spark @ 2243eea)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `8077f15f3a45`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 13.70 | 838 |
| node-idempotency | True | True | 29.10 | 1813 |
| go-worker-pool | False | True | 66.70 | 2753 |
| go-transfer-ledger | True | True | 117.60 | 4600 |
| statement-redact | False | True | 30.90 | 1709 |
| stock-transfer | True | True | 8.90 | 542 |
| payment-recovery | True | True | 9.20 | 559 |
| ticket-routing | True | True | 3.00 | 169 |
| evidence-revisions | True | True | 4.00 | 238 |
| multilingual-evidence | True | True | 4.60 | 279 |
| long-context-retrieval | True | True | 3.90 | 51 |
| security-boundary | False | True | 16.60 | 1037 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32019 | 3.74 | 0 | 10.33 |
| Long 32K doc | 31,466 | 0.61201 | 1.84 | 0 | 6.37 |
| Overall | 55,671 | 0.91992 | 2.51 | 0 | 16.70 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 110.66 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 10.45 |
| 32768 | 38,153 | 6/6 | 16.68 |
| 65536 | 76,233 | 6/6 | 29.27 |
| 131072 | 144,573 | 6/6 | 54.26 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 69.97 | 90.46 | 6318 | 4/5 |
| prose | 62.50 | 21.59 | 1348 | 5/5 |
| structured | 72.40 | 13.93 | 997 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 67.22 | 70.38 | 0.18 |
| 2 | 92.83 | 48.60 | 0.19 |
| 4 | 160.20 | 42.91 | 0.34 |
| 8 | 240.01 | 32.95 | 0.46 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 23.52 | 4.83, 6.32, 9.07, 8.99 | 1.27 | True |
| 1 | 22.80 | 4.84, 6.33, 9.09, 9.01 | 1.27 | True |
| 2 | 23.30 | 4.83, 6.30, 9.05, 8.97 | 1.27 | True |
| 3 | 22.64 | 4.82, 6.31, 9.05, 8.97 | 1.27 | True |

Median measured wall time **22.80 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.19 | 6,870.61 | 0.18 | 45,252.42 | zero cached tokens reported |
| 32768 | 5.18 | 6,326.14 | 0.10 | 324,763.62 | zero cached tokens reported |
| 65536 | 10.41 | 6,298.17 | 0.14 | 470,693.01 | zero cached tokens reported |
| 131072 | 21.29 | 6,157.62 | 0.18 | 707,121.28 | zero cached tokens reported |
| 262144 | 45.68 | 5,739.27 | 0.31 | 834,343.33 | zero cached tokens reported |
