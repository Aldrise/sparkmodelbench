# qwen4-35b-a3b-nvfp4 · SparkModelBench

NVIDIA DGX Spark (GB10) · RAD v0.66.0

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `fb0c143fa32b`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 12.50 | 1223 |
| node-idempotency | True | True | 34.60 | 4788 |
| go-worker-pool | True | True | 84.10 | 7105 |
| go-transfer-ledger | True | True | 131.40 | 12181 |
| statement-redact | False | True | 47.20 | 4933 |
| stock-transfer | True | True | 6.40 | 466 |
| payment-recovery | True | True | 6.40 | 513 |
| ticket-routing | True | True | 3.40 | 209 |
| evidence-revisions | True | True | 4.50 | 292 |
| multilingual-evidence | True | True | 3.80 | 300 |
| long-context-retrieval | True | True | 4.10 | 98 |
| security-boundary | False | True | 11.30 | 1172 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32648 | 3.77 | 0 | 31.26 |
| Long 32K doc | 31,466 | 0.61544 | 1.85 | 0 | 30.79 |
| Overall | 55,671 | 0.92459 | 2.52 | 0 | 62.05 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 306.02 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 19.68 |
| 32768 | 38,153 | 6/6 | 38.71 |
| 65536 | 76,233 | 6/6 | 80.79 |
| 131072 | 144,573 | 6/6 | 166.84 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 159.56 | 32.65 | 5169 | 5/5 |
| prose | 100.89 | 17.89 | 1826 | 5/5 |
| structured | 255.19 | 3.37 | 798 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 135.43 | 148.51 | 0.17 |
| 2 | 161.83 | 89.18 | 0.20 |
| 4 | 234.85 | 63.84 | 0.24 |
| 8 | 320.50 | 46.66 | 0.33 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 21.33 | 2.94, 4.86, 6.98, 9.02 | 0.70 | True |
| 1 | 21.48 | 2.86, 4.78, 6.84, 8.82 | 0.68 | True |
| 2 | 21.38 | 2.90, 4.82, 6.87, 8.85 | 0.66 | True |
| 3 | 21.37 | 2.87, 4.80, 6.84, 8.83 | 0.69 | True |

Median measured wall time **21.38 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.28 | 6,385.31 | 0.04 | 185,452.65 | zero cached tokens reported |
| 32768 | 5.29 | 6,199.72 | 0.04 | 758,272.78 | zero cached tokens reported |
| 65536 | 10.79 | 6,073.09 | 0.04 | 1,461,030.85 | zero cached tokens reported |
| 131072 | 22.76 | 5,759.99 | 0.05 | 2,867,155.20 | zero cached tokens reported |
| 262144 | 51.12 | 5,127.65 | 0.04 | 5,767,744.77 | zero cached tokens reported |
