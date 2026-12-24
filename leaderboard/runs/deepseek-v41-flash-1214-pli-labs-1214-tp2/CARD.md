# DeepSeek-V4.1-Flash-1214 · SparkModelBench

2x NVIDIA DGX Spark (GB10, 128 GB unified memory each), stock GPU clocks · PLI Labs 1214 @ 561f7a6b62020bda873664ce2e521f59ab1e6052: MiaAI-Lab/DeepSeek-V4.1-Flash-1214-2x-DGX-Sparks v1.6.1 (1035d447) on ashhart/TensorFold @ 83b5b7f186570f74066f31454b43f499d54a8628, plus the patches in that repository

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `pli-labs-1214` · suite `736e3fdae0b8`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 15.60 | 1270 |
| node-idempotency | True | True | 24.90 | 2041 |
| go-worker-pool | True | True | 253.10 | 15560 |
| go-transfer-ledger | True | True | 138.90 | 6368 |
| statement-redact | False | False | 132.50 | 16781 |
| stock-transfer | True | True | 5.20 | 387 |
| payment-recovery | True | True | 8.10 | 685 |
| ticket-routing | True | True | 3.10 | 198 |
| evidence-revisions | True | True | 3.50 | 291 |
| multilingual-evidence | True | True | 3.60 | 308 |
| long-context-retrieval | True | True | 4.90 | 135 |
| security-boundary | True | True | 9.80 | 627 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.31617 | 3.73 | 0 | 79.10 |
| Long 32K doc | 31,430 | 0.56096 | 1.75 | 0 | 77.11 |
| Overall | 54,957 | 0.88427 | 2.42 | 0 | 156.20 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 123.18 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 15.77 |
| 32768 | 19,115 | 6/6 | 21.30 |
| 65536 | 38,155 | 6/6 | 34.47 |
| 131072 | 72,325 | 6/6 | 51.64 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 94.17 | 49.82 | 4664 | 5/5 |
| prose | 61.15 | 32.45 | 1987 | 5/5 |
| structured | 129.39 | 5.80 | 710 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 68.99 | 75.59 | 0.33 |
| 2 | 100.80 | 58.55 | 0.66 |
| 4 | 133.29 | 41.72 | 1.16 |
| 8 | 172.95 | 28.32 | 2.68 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 34.15 | 3.76, 18.40, 25.23, 8.89 | 0.61 | True |
| 1 | 32.71 | 3.58, 16.98, 23.35, 7.61 | 0.66 | True |
| 2 | 32.29 | 3.56, 16.69, 22.96, 7.56 | 0.67 | True |
| 3 | 32.08 | 3.56, 16.12, 22.44, 7.54 | 0.71 | True |

Median measured wall time **32.29 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.31 | 3,553.34 | 0.17 | 47,439.80 | zero cached tokens reported |
| 32768 | 6.91 | 4,741.10 | 0.18 | 182,687.91 | zero cached tokens reported |
| 65536 | 13.22 | 4,957.25 | 0.19 | 347,997.85 | zero cached tokens reported |
| 131072 | 26.28 | 4,986.93 | 0.21 | 628,874.93 | zero cached tokens reported |
| 262144 | 53.64 | 4,887.03 | 0.24 | 1,074,541.21 | zero cached tokens reported |
