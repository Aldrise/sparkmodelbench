# qwen4-35b-a3b · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · vLLM + MTP-3 reduced draft vocab (WIVEB/qwen4-35b-a3b-dgx-spark @ 37194b6)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `093ce78e703b`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 15.00 | 940 |
| node-idempotency | True | True | 30.20 | 1947 |
| go-worker-pool | True | True | 66.10 | 2576 |
| go-transfer-ledger | False | True | 76.80 | 2660 |
| statement-redact | False | True | 63.20 | 3449 |
| stock-transfer | True | True | 5.20 | 278 |
| payment-recovery | True | True | 9.20 | 556 |
| ticket-routing | True | True | 3.60 | 188 |
| evidence-revisions | True | True | 4.40 | 251 |
| multilingual-evidence | True | True | 4.40 | 246 |
| long-context-retrieval | True | True | 4.70 | 89 |
| security-boundary | False | True | 16.70 | 884 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32348 | 3.76 | 0 | 8.65 |
| Long 32K doc | 31,466 | 0.61265 | 1.85 | 0 | 6.73 |
| Overall | 55,671 | 0.92171 | 2.51 | 0 | 15.38 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 117.12 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 11.91 |
| 32768 | 38,153 | 6/6 | 18.04 |
| 65536 | 76,233 | 6/6 | 31.09 |
| 131072 | 144,573 | 6/6 | 56.08 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 68.41 | 78.70 | 5476 | 5/5 |
| prose | 54.53 | 29.80 | 1596 | 5/5 |
| structured | 72.34 | 13.11 | 936 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 60.11 | 62.53 | 0.18 |
| 2 | 108.22 | 57.37 | 0.21 |
| 4 | 165.60 | 44.62 | 0.26 |
| 8 | 260.37 | 35.67 | 0.39 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 23.41 | 6.03, 7.78, 9.56, 9.58 | 1.41 | True |
| 1 | 24.22 | 5.99, 7.72, 9.48, 9.49 | 1.40 | True |
| 2 | 22.81 | 5.98, 7.72, 9.50, 9.51 | 1.40 | True |
| 3 | 23.87 | 5.99, 7.72, 9.49, 9.50 | 1.41 | True |

Median measured wall time **23.87 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.42 | 5,752.79 | 0.15 | 54,587.13 | zero cached tokens reported |
| 32768 | 5.43 | 6,034.19 | 0.21 | 156,987.50 | zero cached tokens reported |
| 65536 | 10.81 | 6,061.44 | 0.29 | 225,359.86 | zero cached tokens reported |
| 131072 | 22.01 | 5,956.04 | 0.28 | 472,830.77 | zero cached tokens reported |
| 262144 | 47.05 | 5,572.10 | 0.25 | 1,043,658.28 | zero cached tokens reported |
