# inkling-2-mini · SparkModelBench

2x NVIDIA DGX Spark (GB10, 128 GB unified each, dual-rail 2x200GbE RoCEv2) · Vade v0.4.0 (58ac4d7)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `v040-live-gb10-2x-inkling-2-mini` · suite `a90736ba4bec`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 9.50 | 1137 |
| node-idempotency | True | True | 18.40 | 2184 |
| go-worker-pool | False | True | 31.80 | 1722 |
| go-transfer-ledger | False | True | 55.80 | 4087 |
| statement-redact | False | True | 30.00 | 2648 |
| stock-transfer | True | True | 2.70 | 243 |
| payment-recovery | True | True | 3.60 | 412 |
| ticket-routing | True | True | 2.00 | 163 |
| evidence-revisions | True | True | 3.30 | 394 |
| multilingual-evidence | True | True | 3.50 | 410 |
| long-context-retrieval | True | True | 4.80 | 215 |
| security-boundary | True | True | 5.50 | 475 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 29,490 | 1.09181 | 2.98 | 0 | 24.79 |
| Long 32K doc | 42,107 | 0.43951 | 1.55 | 0 | 26.64 |
| Overall | 71,597 | 0.70819 | 2.03 | 0 | 51.43 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 112.98 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,584 | 6/6 | 12.95 |
| 32768 | 19,104 | 6/6 | 18.07 |
| 65536 | 38,144 | 6/6 | 30.48 |
| 131072 | 72,314 | 6/6 | 51.48 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 122.82 | 26.96 | 3363 | 5/5 |
| prose | 74.96 | 16.00 | 1187 | 5/5 |
| structured | 193.25 | 5.42 | 1022 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 93.13 | 99.12 | 0.18 |
| 2 | 123.37 | 67.56 | 0.27 |
| 4 | 184.15 | 49.52 | 0.34 |
| 8 | 276.28 | 38.81 | 0.49 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 26.04 | 3.07, 11.75, 10.75, 9.75 | 0.09 | False |
| 1 | 24.83 | 3.46, 11.35, 10.35, 9.35 | 0.10 | False |
| 2 | 24.84 | 3.54, 11.45, 10.45, 9.45 | 0.09 | False |
| 3 | 24.98 | 3.49, 11.35, 10.35, 9.35 | 0.09 | False |

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.44 | 5,673.52 | 0.02 | 516,356.76 | zero cached tokens reported |
| 32768 | 6.02 | 5,442.72 | 0.05 | 686,154.62 | zero cached tokens reported |
| 65536 | 13.05 | 5,021.11 | 0.09 | 731,542.88 | zero cached tokens reported |
| 131072 | 29.38 | 4,461.15 | 0.17 | 757,856.27 | zero cached tokens reported |
| 262144 | 73.45 | 3,568.83 | 0.34 | 770,764.67 | zero cached tokens reported |
