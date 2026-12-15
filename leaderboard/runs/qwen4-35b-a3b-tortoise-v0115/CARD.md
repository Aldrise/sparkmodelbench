# qwen4-35b-a3b-nvfp4 · SparkModelBench

1x NVIDIA DGX Spark (GB10, sm_121, 128 GB unified LPDDR5X) · Tortoise (qwen4-engine v0.1.15 @ 0a3fb6d, native Rust + CUDA 13.0 sm_121)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `7f8ba8f1f325`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 10.20 | 935 |
| node-idempotency | True | True | 38.40 | 4158 |
| go-worker-pool | True | True | 42.60 | 1765 |
| go-transfer-ledger | False | True | 55.80 | 2337 |
| statement-redact | False | False | 90.70 | 8375 |
| stock-transfer | True | True | 4.70 | 359 |
| payment-recovery | True | True | 8.70 | 777 |
| ticket-routing | True | True | 3.00 | 223 |
| evidence-revisions | True | True | 3.90 | 327 |
| multilingual-evidence | True | True | 3.90 | 352 |
| long-context-retrieval | True | True | 4.90 | 79 |
| security-boundary | True | True | 4.90 | 412 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32760 | 3.77 | 0 | 25.06 |
| Long 32K doc | 31,466 | 0.61719 | 1.85 | 0 | 28.32 |
| Overall | 55,671 | 0.92606 | 2.52 | 0 | 53.39 |

## Enntity · long-context 2-hop needles

Overall: **23/24** (95.83%) in 363.33 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 25.94 |
| 32768 | 38,153 | 5/6 | 48.73 |
| 65536 | 76,233 | 6/6 | 96.62 |
| 131072 | 144,573 | 6/6 | 192.04 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 125.29 | 32.23 | 4069 | 5/5 |
| prose | 82.14 | 14.16 | 1191 | 5/5 |
| structured | 152.45 | 7.87 | 1104 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 114.70 | 120.47 | 0.11 |
| 2 | 122.58 | 67.80 | 0.14 |
| 4 | 187.61 | 49.58 | 0.31 |
| 8 | 222.95 | 31.03 | 0.42 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 32.05 | 4.81, 11.43, 15.49, 4.77 | 0.94 | True |
| 1 | 33.27 | 5.39, 13.50, 17.71, 5.90 | 1.23 | True |
| 2 | 31.29 | 5.36, 12.48, 15.94, 5.71 | 0.95 | True |
| 3 | 31.54 | 4.82, 11.39, 14.81, 4.89 | 0.63 | True |

Median measured wall time **31.54 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.60 | 5,118.82 | 0.02 | 413,716.48 | zero cached tokens reported |
| 32768 | 6.34 | 5,164.54 | 0.03 | 1,307,842.75 | zero cached tokens reported |
| 65536 | 12.96 | 5,057.27 | 0.03 | 2,068,360.42 | zero cached tokens reported |
| 131072 | 27.18 | 4,822.57 | 0.04 | 3,597,716.29 | zero cached tokens reported |
| 262144 | 59.92 | 4,374.68 | 0.05 | 4,945,833.25 | zero cached tokens reported |
