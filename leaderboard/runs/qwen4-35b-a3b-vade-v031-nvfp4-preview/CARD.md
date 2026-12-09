# qwen4-35b-a3b-nvfp4-hybrid · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · Vade v0.3.1-qwen4-nvfp4-hybrid (0e9141796d)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `a90736ba4bec`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 13.50 | 1152 |
| node-idempotency | True | True | 26.00 | 2856 |
| go-worker-pool | True | True | 105.70 | 5729 |
| go-transfer-ledger | True | True | 141.40 | 13059 |
| statement-redact | False | False | 75.10 | 8373 |
| stock-transfer | True | True | 8.00 | 456 |
| payment-recovery | True | True | 9.00 | 632 |
| ticket-routing | True | True | 3.10 | 208 |
| evidence-revisions | True | True | 4.60 | 283 |
| multilingual-evidence | True | True | 4.60 | 304 |
| long-context-retrieval | True | True | 5.20 | 51 |
| security-boundary | False | True | 17.00 | 1521 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32414 | 3.76 | 0 | 30.25 |
| Long 32K doc | 31,466 | 0.61710 | 1.85 | 0 | 31.07 |
| Overall | 55,671 | 0.92451 | 2.52 | 0 | 61.32 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 167.83 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 12.03 |
| 32768 | 38,153 | 6/6 | 24.29 |
| 65536 | 76,233 | 6/6 | 47.92 |
| 131072 | 144,573 | 6/6 | 83.59 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 149.47 | 18.79 | 2786 | 5/5 |
| prose | 79.77 | 19.13 | 1572 | 5/5 |
| structured | 220.63 | 3.77 | 799 | 5/5 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 27.73 | 4.54, 15.49, 13.02, 14.96 | 1.52 | True |
| 1 | 27.45 | 4.43, 13.88, 14.34, 14.84 | 1.51 | True |
| 2 | 28.33 | 4.45, 13.87, 14.33, 14.80 | 1.50 | True |
| 3 | 27.29 | 4.46, 13.87, 14.33, 14.81 | 1.50 | True |

Median measured wall time **27.45 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.97 | 4,162.45 | 0.00 | 2,791,141.40 | zero cached tokens reported |
| 32768 | 7.88 | 4,156.57 | 0.01 | 6,151,304.67 | zero cached tokens reported |
| 65536 | 15.95 | 4,108.41 | 0.01 | 8,156,316.12 | zero cached tokens reported |
| 131072 | 32.81 | 3,994.92 | 0.03 | 4,147,454.36 | zero cached tokens reported |
| 262144 | 70.28 | 3,730.05 | 0.12 | 2,212,540.41 | zero cached tokens reported |
