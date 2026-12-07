# Qwen4-35B-A3B-FP8 · SparkModelBench

1 x NVIDIA DGX Spark, NVIDIA GB10 Grace Blackwell, 128 GiB unified LPDDR5X · TensorFold Native 1.2.7 (CUDA), upstream 93a2e93ecebff8aa52b88e58c5dd222516e69c5f with the dflash2-1m patch set bd01807ab297

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `a94a8e07e3ab`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 7.80 | 906 |
| node-idempotency | True | True | 16.70 | 2073 |
| go-worker-pool | True | True | 56.40 | 1848 |
| go-transfer-ledger | True | True | 51.80 | 3519 |
| statement-redact | True | True | 30.50 | 2812 |
| stock-transfer | True | True | 4.10 | 412 |
| payment-recovery | True | True | 6.50 | 718 |
| ticket-routing | True | True | 3.40 | 331 |
| evidence-revisions | True | True | 2.60 | 263 |
| multilingual-evidence | True | True | 2.80 | 299 |
| long-context-retrieval | True | True | 4.50 | 97 |
| security-boundary | False | True | 17.60 | 2079 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.33301 | 3.79 | 0 | 12.79 |
| Long 32K doc | 31,466 | 0.62760 | 1.87 | 0 | 10.98 |
| Overall | 55,671 | 0.93431 | 2.55 | 0 | 23.77 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 291.34 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 24.51 |
| 32768 | 38,153 | 6/6 | 21.86 |
| 65536 | 76,233 | 6/6 | 64.34 |
| 131072 | 144,573 | 6/6 | 180.63 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 171.65 | 28.02 | 4790 | 5/5 |
| prose | 97.73 | 17.01 | 1614 | 5/5 |
| structured | 274.53 | 3.50 | 933 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 134.89 | 143.51 | 0.10 |
| 2 | 175.51 | 98.81 | 0.20 |
| 4 | 238.20 | 68.63 | 0.26 |
| 8 | 225.26 | 64.80 | 2.18 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 24.27 | 3.83, 6.65, 9.41, 12.17 | 11.39 | True |
| 1 | 23.41 | 3.61, 6.41, 9.22, 11.96 | 11.41 | True |
| 2 | 24.98 | 3.56, 6.32, 9.15, 11.95 | 11.45 | True |
| 3 | 23.05 | 3.58, 6.39, 9.15, 11.92 | 11.41 | True |

Median measured wall time **23.41 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.70 | 4,826.47 | 0.04 | 183,323.64 | zero cached tokens reported |
| 32768 | 6.45 | 5,081.56 | 0.07 | 486,200.96 | zero cached tokens reported |
| 65536 | 12.93 | 5,069.08 | 0.09 | 728,566.35 | zero cached tokens reported |
| 131072 | 26.51 | 4,944.90 | 0.14 | 919,364.79 | zero cached tokens reported |
| 262144 | 55.83 | 4,695.51 | 0.25 | 1,053,857.94 | zero cached tokens reported |
