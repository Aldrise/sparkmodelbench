# qwen4-35b-a3b · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles 58ddf88f388d64062aaecf4e75d5f5174563febf (Qwen4 H2)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `665391d2f289`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 7.60 | 973 |
| node-idempotency | True | True | 17.20 | 2571 |
| go-worker-pool | True | True | 63.90 | 3303 |
| go-transfer-ledger | True | True | 49.80 | 3751 |
| statement-redact | False | True | 28.70 | 3100 |
| stock-transfer | True | True | 3.30 | 386 |
| payment-recovery | True | True | 5.90 | 728 |
| ticket-routing | True | True | 2.10 | 173 |
| evidence-revisions | True | True | 2.50 | 262 |
| multilingual-evidence | True | True | 2.70 | 316 |
| long-context-retrieval | True | True | 4.40 | 219 |
| security-boundary | False | True | 8.20 | 913 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32451 | 3.76 | 0 | 8.12 |
| Long 32K doc | 31,466 | 0.61737 | 1.85 | 0 | 6.16 |
| Overall | 55,671 | 0.92482 | 2.52 | 0 | 14.28 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 249.76 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 17.18 |
| 32768 | 38,153 | 6/6 | 33.64 |
| 65536 | 76,233 | 6/6 | 69.49 |
| 131072 | 144,573 | 6/6 | 129.45 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 181.69 | 26.60 | 4742 | 5/5 |
| prose | 113.06 | 16.83 | 1875 | 5/5 |
| structured | 298.33 | 3.47 | 997 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 137.90 | 148.47 | 0.14 |
| 2 | 200.09 | 110.86 | 0.16 |
| 4 | 290.75 | 85.43 | 0.19 |
| 8 | 380.12 | 51.32 | 0.25 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 21.59 | 3.40, 4.59, 13.14, 6.11 | 0.33 | True |
| 1 | 21.36 | 3.34, 4.53, 12.95, 5.97 | 0.35 | True |
| 2 | 21.59 | 3.34, 4.53, 12.88, 5.96 | 0.34 | True |
| 3 | 20.80 | 3.33, 4.52, 12.86, 5.95 | 0.33 | True |

Median measured wall time **21.36 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.13 | 7,259.48 | 0.07 | 112,663.66 | zero cached tokens reported |
| 32768 | 4.52 | 7,249.69 | 0.09 | 376,513.85 | zero cached tokens reported |
| 65536 | 9.17 | 7,149.42 | 0.10 | 685,666.46 | zero cached tokens reported |
| 131072 | 18.66 | 7,025.22 | 0.12 | 1,089,588.10 | zero cached tokens reported |
| 262144 | 38.23 | 6,857.35 | 0.16 | 1,651,560.88 | zero cached tokens reported |
