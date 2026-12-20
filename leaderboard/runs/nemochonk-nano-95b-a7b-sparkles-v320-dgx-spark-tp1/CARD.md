# nemochonk-nano · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles v3.2.0 (2ca53e26a47b316fece0cd051e9f3445dceaf52f, M5 Wave 18 R5 MSE-NVFP4)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `afc6d6c4f4b0`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 11.00 | 1001 |
| node-idempotency | True | True | 17.60 | 1687 |
| go-worker-pool | True | True | 135.10 | 9842 |
| go-transfer-ledger | True | True | 85.00 | 5743 |
| statement-redact | False | True | 81.20 | 6679 |
| stock-transfer | True | True | 2.60 | 197 |
| payment-recovery | False | True | 7.10 | 621 |
| ticket-routing | True | True | 1.60 | 135 |
| evidence-revisions | True | True | 2.30 | 191 |
| multilingual-evidence | True | True | 2.20 | 187 |
| long-context-retrieval | True | True | 3.00 | 90 |
| security-boundary | True | True | 6.90 | 592 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,665 | 1.45197 | 4.27 | 0 | 11.42 |
| Long 32K doc | 29,672 | 0.65310 | 1.92 | 0 | 8.14 |
| Overall | 52,337 | 0.99906 | 2.72 | 0 | 19.56 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 127.60 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 10.84 |
| 32768 | 19,100 | 6/6 | 18.74 |
| 65536 | 38,140 | 6/6 | 34.73 |
| 131072 | 72,310 | 6/6 | 63.29 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 97.09 | 47.06 | 4511 | 5/5 |
| prose | 100.64 | 20.02 | 2046 | 5/5 |
| structured | 146.92 | 6.56 | 945 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 85.50 | 89.63 | 0.15 |
| 2 | 132.20 | 68.80 | 0.16 |
| 4 | 203.94 | 54.91 | 0.19 |
| 8 | 305.08 | 40.10 | 0.24 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 18.48 | 2.72, 3.94, 5.20, 5.82 | 0.60 | True |
| 1 | 18.26 | 2.72, 3.94, 5.18, 5.79 | 0.59 | True |
| 2 | 18.63 | 2.72, 3.93, 5.17, 5.78 | 0.59 | True |
| 3 | 18.53 | 2.72, 3.93, 5.19, 5.81 | 0.60 | True |

Median measured wall time **18.53 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.04 | 7,845.35 | 0.02 | 336,385.66 | zero cached tokens reported |
| 32768 | 4.10 | 7,992.27 | 0.03 | 1,070,639.74 | zero cached tokens reported |
| 65536 | 8.39 | 7,811.41 | 0.04 | 1,716,905.50 | zero cached tokens reported |
| 131072 | 17.80 | 7,361.56 | 0.06 | 2,386,077.33 | zero cached tokens reported |
| 262144 | 40.83 | 6,421.07 | 0.09 | 3,069,026.88 | zero cached tokens reported |
