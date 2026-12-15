# Qwen/Qwen4-35B-A3B · SparkModelBench

1 × NVIDIA DGX Spark (GB10, 128 GiB unified memory, sm_121a) · ALDRISE Engine V8.1

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `5f2ec1a830e6`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 6.50 | 1242 |
| node-idempotency | True | True | 9.80 | 2144 |
| go-worker-pool | True | True | 45.10 | 3429 |
| go-transfer-ledger | True | True | 41.60 | 3892 |
| statement-redact | False | True | 14.00 | 1613 |
| stock-transfer | True | True | 1.90 | 341 |
| payment-recovery | True | True | 3.50 | 675 |
| ticket-routing | True | True | 1.30 | 198 |
| evidence-revisions | True | True | 1.50 | 281 |
| multilingual-evidence | True | True | 1.60 | 321 |
| long-context-retrieval | True | True | 1.80 | 97 |
| security-boundary | False | True | 7.00 | 900 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32483 | 3.76 | 0 | 10.41 |
| Long 32K doc | 31,466 | 0.62050 | 1.86 | 0 | 5.95 |
| Overall | 55,671 | 0.92673 | 2.53 | 0 | 16.36 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 117.55 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 9.19 |
| 32768 | 38,153 | 6/6 | 16.45 |
| 65536 | 76,233 | 6/6 | 31.65 |
| 131072 | 144,573 | 6/6 | 60.26 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 276.14 | 7.92 | 2159 | 5/5 |
| prose | 134.69 | 8.64 | 1146 | 5/5 |
| structured | 412.71 | 2.47 | 991 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 181.26 | 196.77 | 0.11 |
| 2 | 222.39 | 127.19 | 0.19 |
| 4 | 307.01 | 90.85 | 0.29 |
| 8 | 423.57 | 62.55 | 0.58 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 12.34 | 1.32, 1.71, 2.09, 2.49 | 0.81 | True |
| 1 | 11.97 | 1.38, 1.72, 2.09, 2.47 | 0.80 | True |
| 2 | 11.68 | 1.36, 1.71, 2.08, 2.46 | 0.80 | True |
| 3 | 11.78 | 1.31, 1.66, 2.03, 2.40 | 0.79 | True |

Median measured wall time **11.78 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.54 | 15,115.28 | 0.00 | 2,106,995.88 | zero cached tokens reported |
| 32768 | 2.09 | 15,662.90 | 0.01 | 6,523,591.48 | zero cached tokens reported |
| 65536 | 4.19 | 15,654.04 | 0.01 | 9,276,150.04 | zero cached tokens reported |
| 131072 | 8.48 | 15,453.76 | 0.01 | 10,575,439.73 | zero cached tokens reported |
| 262144 | 17.56 | 14,928.44 | 0.02 | 12,121,705.36 | zero cached tokens reported |
