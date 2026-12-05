# Qwen/Qwen4-35B-A3B · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · vLLM main f247de72b + myllmbox patches (myllmbox/qwen4-35B-A3B-recipe @ a04ddda)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `093ce78e703b`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 12.00 | 953 |
| node-idempotency | True | True | 19.20 | 1676 |
| go-worker-pool | False | True | 63.60 | 2564 |
| go-transfer-ledger | False | True | 90.10 | 4342 |
| statement-redact | False | True | 24.10 | 1259 |
| stock-transfer | True | True | 5.90 | 325 |
| payment-recovery | True | True | 9.60 | 564 |
| ticket-routing | True | True | 3.70 | 225 |
| evidence-revisions | True | True | 4.70 | 239 |
| multilingual-evidence | True | True | 4.80 | 248 |
| long-context-retrieval | True | True | 4.20 | 88 |
| security-boundary | False | True | 10.80 | 622 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.31807 | 3.74 | 0 | 7.46 |
| Long 32K doc | 31,466 | 0.60992 | 1.84 | 0 | 6.26 |
| Overall | 55,671 | 0.91782 | 2.50 | 0 | 13.71 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 109.18 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 9.41 |
| 32768 | 38,153 | 6/6 | 15.99 |
| 65536 | 76,233 | 6/6 | 29.49 |
| 131072 | 144,573 | 6/6 | 54.29 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 118.76 | 25.36 | 2922 | 5/5 |
| prose | 58.91 | 27.02 | 1588 | 5/5 |
| structured | 180.43 | 4.54 | 797 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 82.56 | 87.20 | 0.18 |
| 2 | 130.54 | 70.23 | 0.20 |
| 4 | 220.18 | 64.88 | 0.28 |
| 8 | 343.62 | 50.21 | 0.44 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 24.14 | 8.02, 9.73, 10.76, 9.84 | 2.71 | True |
| 1 | 22.75 | 8.02, 9.74, 10.55, 9.63 | 2.71 | True |
| 2 | 22.75 | 8.01, 9.73, 10.55, 9.63 | 2.72 | True |
| 3 | 24.87 | 8.03, 9.75, 10.58, 9.66 | 2.73 | True |

Median measured wall time **22.75 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.45 | 5,652.20 | 0.11 | 72,755.69 | zero cached tokens reported |
| 32768 | 5.60 | 5,849.43 | 0.17 | 194,378.86 | zero cached tokens reported |
| 65536 | 11.25 | 5,827.67 | 0.26 | 254,892.81 | zero cached tokens reported |
| 131072 | 22.89 | 5,726.60 | 0.22 | 605,905.96 | zero cached tokens reported |
| 262144 | 48.49 | 5,405.61 | 0.14 | 1,940,628.66 | zero cached tokens reported |
