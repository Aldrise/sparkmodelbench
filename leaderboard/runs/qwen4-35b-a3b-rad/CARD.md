# qwen4-35b-a3b · SparkModelBench

NVIDIA DGX Spark (GB10) · RAD v0.63.0

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `a90736ba4bec`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 11.70 | 1192 |
| node-idempotency | True | True | 14.60 | 1917 |
| go-worker-pool | True | True | 111.50 | 9962 |
| go-transfer-ledger | True | True | 91.50 | 8611 |
| statement-redact | False | False | 81.90 | 8375 |
| stock-transfer | True | True | 5.50 | 431 |
| payment-recovery | True | True | 7.80 | 646 |
| ticket-routing | True | True | 4.70 | 295 |
| evidence-revisions | True | True | 4.80 | 364 |
| multilingual-evidence | True | True | 4.10 | 353 |
| long-context-retrieval | True | True | 6.00 | 209 |
| security-boundary | False | True | 8.00 | 793 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.33355 | 3.79 | 0 | 30.31 |
| Long 32K doc | 31,466 | 0.61971 | 1.86 | 0 | 32.47 |
| Overall | 55,671 | 0.93008 | 2.53 | 0 | 62.78 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 417.65 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 27.13 |
| 32768 | 38,153 | 6/6 | 54.90 |
| 65536 | 76,233 | 6/6 | 113.02 |
| 131072 | 144,573 | 6/6 | 222.60 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 155.62 | 38.42 | 6112 | 5/5 |
| prose | 98.68 | 15.39 | 1523 | 5/5 |
| structured | 248.77 | 4.16 | 997 | 4/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 110.75 | 125.95 | 0.17 |
| 2 | 175.69 | 95.90 | 0.16 |
| 4 | 240.54 | 64.87 | 0.22 |
| 8 | 312.25 | 44.02 | 0.34 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 26.78 | 4.19, 7.37, 10.72, 14.06 | 1.18 | True |
| 1 | 27.29 | 4.17, 7.34, 10.65, 13.95 | 1.15 | True |
| 2 | 26.94 | 4.17, 7.33, 10.65, 13.97 | 1.16 | True |
| 3 | 26.63 | 4.16, 7.34, 10.66, 13.95 | 1.16 | True |

Median measured wall time **26.94 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.86 | 4,403.13 | 0.04 | 188,734.02 | zero cached tokens reported |
| 32768 | 7.32 | 4,476.62 | 0.04 | 755,127.44 | zero cached tokens reported |
| 65536 | 15.04 | 4,356.24 | 0.04 | 1,588,058.54 | zero cached tokens reported |
| 131072 | 31.27 | 4,191.95 | 0.04 | 2,900,336.34 | zero cached tokens reported |

Outside the declared context limit including output reserve: 262144.
