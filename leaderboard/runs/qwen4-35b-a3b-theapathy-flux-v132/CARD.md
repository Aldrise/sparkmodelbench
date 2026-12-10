# Qwen4-35B-A3B-NVFP4-Hybrid · SparkModelBench

1x NVIDIA DGX Spark (GB10, sm_121a, 48 SMs, 119.7 GiB LPDDR5X UMA) · Flux Engine v1.3.2 (Native Rust/CUDA sm_121a)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `fb0c143fa32b`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 7.00 | 889 |
| node-idempotency | True | True | 10.20 | 1536 |
| go-worker-pool | True | True | 50.40 | 3349 |
| go-transfer-ledger | True | True | 50.00 | 2361 |
| statement-redact | False | True | 16.10 | 1422 |
| stock-transfer | True | True | 3.50 | 433 |
| payment-recovery | True | True | 5.10 | 683 |
| ticket-routing | True | True | 2.60 | 295 |
| evidence-revisions | True | True | 2.60 | 337 |
| multilingual-evidence | True | True | 2.40 | 302 |
| long-context-retrieval | True | True | 3.10 | 144 |
| security-boundary | False | True | 4.10 | 424 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32022 | 3.74 | 0 | 20.93 |
| Long 32K doc | 31,466 | 0.61639 | 1.85 | 0 | 19.39 |
| Overall | 55,671 | 0.92241 | 2.52 | 0 | 40.31 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 210.05 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 14.52 |
| 32768 | 38,153 | 6/6 | 27.53 |
| 65536 | 76,233 | 6/6 | 55.88 |
| 131072 | 144,573 | 6/6 | 112.12 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 197.91 | 15.20 | 3012 | 5/5 |
| prose | 112.26 | 9.37 | 1009 | 5/5 |
| structured | 506.71 | 1.63 | 772 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 157.16 | 171.26 | 0.14 |
| 2 | 210.66 | 126.17 | 0.24 |
| 4 | 282.88 | 86.58 | 0.46 |
| 8 | 438.73 | 72.65 | 0.92 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 16.65 | 2.01, 3.10, 4.24, 5.40 | 0.94 | True |
| 1 | 16.46 | 1.97, 3.06, 4.19, 5.34 | 0.93 | True |
| 2 | 16.70 | 1.99, 3.08, 4.20, 5.35 | 0.93 | True |
| 3 | 16.54 | 1.99, 3.09, 4.21, 5.36 | 0.94 | True |

Median measured wall time **16.54 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.85 | 9,652.22 | 0.02 | 382,196.51 | zero cached tokens reported |
| 32768 | 3.57 | 9,172.90 | 0.02 | 1,396,105.83 | zero cached tokens reported |
| 65536 | 7.39 | 8,861.99 | 0.03 | 2,660,172.11 | zero cached tokens reported |
| 131072 | 15.31 | 8,559.29 | 0.03 | 4,506,670.33 | zero cached tokens reported |
| 262144 | 32.77 | 7,998.33 | 0.04 | 6,558,354.81 | zero cached tokens reported |
