# qwen4-35b-a3b · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · vLLM + Alssndr0 12-patch campaign (Alssndr0/qwen4-35b-a3b-spark-vllm @ 17f5af8)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `8077f15f3a45`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 8.50 | 813 |
| node-idempotency | True | True | 17.40 | 1700 |
| go-worker-pool | True | True | 233.10 | 4925 |
| go-transfer-ledger | False | True | 57.60 | 2454 |
| statement-redact | False | True | 31.70 | 2560 |
| stock-transfer | True | True | 4.70 | 402 |
| payment-recovery | True | True | 6.20 | 445 |
| ticket-routing | True | True | 2.80 | 232 |
| evidence-revisions | True | True | 3.80 | 261 |
| multilingual-evidence | True | True | 3.70 | 246 |
| long-context-retrieval | True | True | 3.80 | 94 |
| security-boundary | False | True | 6.60 | 545 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32095 | 3.75 | 0 | 7.44 |
| Long 32K doc | 31,466 | 0.61250 | 1.84 | 0 | 5.98 |
| Overall | 55,671 | 0.92053 | 2.51 | 0 | 13.42 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 101.05 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 8.31 |
| 32768 | 38,153 | 6/6 | 14.62 |
| 65536 | 76,233 | 6/6 | 27.28 |
| 131072 | 144,573 | 6/6 | 50.84 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 160.50 | 39.85 | 6207 | 5/5 |
| prose | 85.19 | 17.61 | 1489 | 5/5 |
| structured | 264.96 | 3.15 | 798 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 148.14 | 158.53 | 0.12 |
| 2 | 185.72 | 112.88 | 0.17 |
| 4 | 280.83 | 79.02 | 0.29 |
| 8 | 431.44 | 62.40 | 0.41 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 21.37 | 7.84, 9.42, 10.33, 9.39 | 2.58 | True |
| 1 | 21.49 | 7.58, 9.16, 9.87, 8.93 | 2.58 | True |
| 2 | 20.81 | 7.59, 9.17, 9.88, 8.94 | 2.58 | True |
| 3 | 19.98 | 7.59, 9.17, 9.88, 8.94 | 2.58 | True |

Median measured wall time **20.81 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.35 | 6,057.29 | 0.09 | 92,147.45 | zero cached tokens reported |
| 32768 | 5.29 | 6,193.70 | 0.15 | 218,069.53 | zero cached tokens reported |
| 65536 | 10.60 | 6,180.53 | 0.24 | 278,159.30 | zero cached tokens reported |
| 131072 | 21.68 | 6,046.49 | 0.20 | 653,230.47 | zero cached tokens reported |
| 262144 | 46.26 | 5,667.28 | 0.11 | 2,409,743.99 | zero cached tokens reported |
