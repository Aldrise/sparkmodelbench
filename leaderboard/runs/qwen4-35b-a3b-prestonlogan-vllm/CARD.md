# Qwen4-35B-A3B · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · vLLM qwen4-arm64-cu132 (prestonlogan/Qwen4-35B-Single-DGX-Spark @ 2020f8c, v1.6.0)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `093ce78e703b`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 10.90 | 998 |
| node-idempotency | True | True | 20.60 | 1961 |
| go-worker-pool | True | True | 64.60 | 3134 |
| go-transfer-ledger | False | True | 83.10 | 3362 |
| statement-redact | False | True | 22.50 | 1622 |
| stock-transfer | True | True | 4.50 | 344 |
| payment-recovery | True | True | 6.70 | 481 |
| ticket-routing | True | True | 2.70 | 225 |
| evidence-revisions | True | True | 3.50 | 238 |
| multilingual-evidence | True | True | 3.90 | 249 |
| long-context-retrieval | True | True | 7.20 | 229 |
| security-boundary | False | True | 4.50 | 371 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.33545 | 3.80 | 0 | 8.38 |
| Long 32K doc | 31,466 | 0.61585 | 1.85 | 0 | 9.43 |
| Overall | 55,671 | 0.92872 | 2.53 | 0 | 17.81 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 146.85 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 11.72 |
| 32768 | 38,153 | 6/6 | 20.24 |
| 65536 | 76,233 | 6/6 | 38.87 |
| 131072 | 144,573 | 6/6 | 76.02 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 127.22 | 46.50 | 5727 | 5/5 |
| prose | 80.12 | 14.25 | 1134 | 5/5 |
| structured | 157.42 | 6.08 | 938 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 109.33 | 116.16 | 0.13 |
| 2 | 173.45 | 93.30 | 0.13 |
| 4 | 254.34 | 69.52 | 0.18 |
| 8 | 377.16 | 52.38 | 0.30 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 25.33 | 4.31, 7.78, 11.34, 14.85 | 0.36 | True |
| 1 | 25.23 | 4.20, 7.60, 11.13, 14.64 | 0.36 | True |
| 2 | 24.32 | 4.18, 7.61, 11.13, 14.64 | 0.36 | True |
| 3 | 24.71 | 4.18, 7.59, 11.11, 14.64 | 0.36 | True |

Median measured wall time **24.71 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.71 | 4,792.07 | 0.16 | 51,319.64 | unverified |
| 32768 | 6.96 | 4,711.09 | 0.09 | 353,713.30 | unverified |
| 65536 | 14.20 | 4,614.91 | 0.12 | 571,907.29 | unverified |
| 131072 | 29.31 | 4,471.28 | 0.17 | 794,058.13 | unverified |

Outside the declared context limit including output reserve: 262144.
