# qwen4-35b-a3b-nvfp4 · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · SGLang 0.5.24.dev1+gcd1dc28 (sojufx recipe @ a1c29d19)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `58fa117e33db`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 24.90 | 1118 |
| node-idempotency | True | True | 58.70 | 5001 |
| go-worker-pool | False | True | 78.30 | 2857 |
| go-transfer-ledger | True | True | 78.00 | 3413 |
| statement-redact | False | False | 140.40 | 8387 |
| stock-transfer | True | True | 7.50 | 414 |
| payment-recovery | True | True | 10.80 | 605 |
| ticket-routing | True | True | 4.20 | 229 |
| evidence-revisions | True | True | 5.40 | 273 |
| multilingual-evidence | True | True | 6.10 | 318 |
| long-context-retrieval | True | True | 5.90 | 88 |
| security-boundary | False | True | 14.60 | 696 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.31721 | 3.73 | 0 | 12.12 |
| Long 32K doc | — | — | — | — | skipped (SGLang 32K prompt logprobs (~32 GiB unchunked logits) exceeds 22.6 GiB MemAvailable on unified-memory host) |
| Overall | 24,205 | 1.31721 | 3.73 | 0 | 12.12 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 211.70 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 12.67 |
| 32768 | 38,153 | 6/6 | 40.20 |
| 65536 | 76,233 | 6/6 | 78.71 |
| 131072 | 144,573 | 6/6 | 80.12 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 102.22 | 31.09 | 3201 | 5/5 |
| prose | 53.45 | 33.76 | 1824 | 5/5 |
| structured | 160.18 | 5.14 | 797 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 81.81 | 86.55 | 0.21 |
| 2 | 125.75 | 69.14 | 0.31 |
| 4 | 190.89 | 54.74 | 0.31 |
| 8 | 185.57 | 51.54 | 2.60 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 33.12 | 8.33, 11.40, 14.41, 15.28 | 10.03 | True |
| 1 | 32.75 | 7.93, 10.93, 13.93, 14.80 | 9.96 | True |
| 2 | 31.40 | 7.93, 10.93, 13.93, 14.80 | 9.95 | True |
| 3 | 32.38 | 7.93, 10.94, 13.97, 14.83 | 9.98 | True |

Median measured wall time **32.38 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.02 | 4,064.63 | 2.08 | 3,940.98 | zero cached tokens reported |
| 32768 | 7.94 | 4,129.28 | 7.96 | 4,115.76 | zero cached tokens reported |
| 65536 | 16.12 | 4,065.37 | 16.15 | 4,059.03 | zero cached tokens reported |
| 131072 | 33.85 | 3,872.11 | 33.46 | 3,917.77 | zero cached tokens reported |

Outside the declared context limit including output reserve: 262144.
