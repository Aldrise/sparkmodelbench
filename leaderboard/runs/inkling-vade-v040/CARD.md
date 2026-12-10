# inkling-2-mini · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB unified) · Vade v0.4.0 (58ac4d7)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `v040-live-gb10-1x-inkling-2-mini` · suite `a90736ba4bec`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 10.00 | 1137 |
| node-idempotency | True | True | 20.50 | 2184 |
| go-worker-pool | False | True | 34.00 | 1722 |
| go-transfer-ledger | False | True | 61.70 | 4086 |
| statement-redact | False | True | 35.10 | 2642 |
| stock-transfer | True | True | 2.80 | 243 |
| payment-recovery | True | True | 3.90 | 412 |
| ticket-routing | True | True | 2.10 | 163 |
| evidence-revisions | True | True | 3.30 | 394 |
| multilingual-evidence | True | True | 3.70 | 410 |
| long-context-retrieval | True | True | 2.70 | 215 |
| security-boundary | True | True | 7.20 | 475 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 29,490 | 1.09181 | 2.98 | 0 | 26.58 |
| Long 32K doc | 42,107 | 0.43951 | 1.55 | 0 | 28.55 |
| Overall | 71,597 | 0.70819 | 2.03 | 0 | 55.13 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 63.67 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,584 | 6/6 | 10.91 |
| 32768 | 19,104 | 6/6 | 12.58 |
| 65536 | 38,144 | 6/6 | 16.69 |
| 131072 | 72,314 | 6/6 | 23.49 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 99.70 | 35.00 | 3466 | 5/5 |
| prose | 57.35 | 20.97 | 1186 | 5/5 |
| structured | 169.65 | 6.19 | 1014 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 69.96 | 74.18 | 0.22 |
| 2 | 103.34 | 57.00 | 0.27 |
| 4 | 155.21 | 43.09 | 0.34 |
| 8 | 215.78 | 30.98 | 0.56 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 30.32 | 4.50, 14.77, 13.77, 12.78 | 0.12 | False |
| 1 | 30.49 | 4.19, 14.36, 13.36, 12.36 | 0.11 | False |
| 2 | 30.44 | 4.20, 14.24, 13.24, 12.24 | 0.12 | False |
| 3 | 31.02 | 4.39, 14.39, 13.39, 12.39 | 0.18 | False |

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.69 | 4,839.70 | 0.02 | 492,426.06 | zero cached tokens reported |
| 32768 | 7.72 | 4,244.07 | 0.05 | 653,491.02 | zero cached tokens reported |
| 65536 | 17.59 | 3,726.68 | 0.09 | 707,083.13 | zero cached tokens reported |
| 131072 | 41.75 | 3,139.56 | 0.18 | 728,926.95 | zero cached tokens reported |
| 262144 | 108.93 | 2,406.55 | 0.35 | 742,859.57 | zero cached tokens reported |
