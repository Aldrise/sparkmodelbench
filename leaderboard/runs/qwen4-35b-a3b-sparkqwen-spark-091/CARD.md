# qwen4-35b-a3b-atlas · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · SparkQwen 0.9.1 (Atlas, Enntity/atlas feat/qwen4-35b-a3b)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `f43390ae629d`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 24.10 | 1525 |
| node-idempotency | True | True | 30.80 | 3048 |
| go-worker-pool | True | True | 78.10 | 4364 |
| go-transfer-ledger | True | True | 114.00 | 6733 |
| statement-redact | False | False | 112.50 | 9313 |
| stock-transfer | True | True | 10.30 | 397 |
| payment-recovery | True | True | 16.80 | 1007 |
| ticket-routing | True | True | 5.70 | 231 |
| evidence-revisions | True | True | 8.00 | 353 |
| multilingual-evidence | True | True | 6.80 | 313 |
| long-context-retrieval | True | True | 4.10 | 110 |
| security-boundary | False | True | 8.70 | 703 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32521 | 3.76 | 0 | 30.41 |
| Long 32K doc | 31,466 | 0.61269 | 1.85 | 0 | 32.18 |
| Overall | 55,671 | 0.92249 | 2.52 | 0 | 62.60 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 117.95 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 8.68 |
| 32768 | 38,153 | 6/6 | 15.35 |
| 65536 | 76,233 | 6/6 | 30.16 |
| 131072 | 144,573 | 6/6 | 63.76 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 135.16 | 40.23 | 5466 | 4/5 |
| prose | 83.80 | 18.40 | 1535 | 5/5 |
| structured | 241.35 | 5.11 | 1210 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 105.09 | 109.94 | 0.11 |
| 2 | 160.40 | 84.23 | 0.15 |
| 4 | 237.13 | 64.10 | 0.23 |
| 8 | 358.01 | 48.94 | 0.45 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 22.28 | 3.00, 5.29, 7.62, 9.96 | 1.66 | True |
| 1 | 21.94 | 3.01, 5.31, 7.63, 9.96 | 1.66 | True |
| 2 | 22.22 | 3.01, 5.30, 7.61, 9.95 | 1.67 | True |
| 3 | 22.58 | 3.02, 5.31, 7.63, 9.96 | 1.66 | True |

Median measured wall time **22.22 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.51 | 5,437.57 | 0.08 | 108,152.35 | zero cached tokens reported |
| 32768 | 5.75 | 5,701.00 | 0.08 | 405,138.41 | zero cached tokens reported |
| 65536 | 11.62 | 5,637.66 | 0.09 | 745,761.17 | zero cached tokens reported |
| 131072 | 25.01 | 5,240.90 | 0.10 | 1,304,341.77 | zero cached tokens reported |

Outside the declared context limit including output reserve: 262144.
