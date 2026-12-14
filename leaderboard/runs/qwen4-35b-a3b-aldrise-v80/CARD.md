# Qwen/Qwen4-35B-A3B · SparkModelBench

1 × NVIDIA DGX Spark (GB10, 128 GiB unified memory, sm_121a) · ALDRISE Engine V8 Wave 22 production

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `5f2ec1a830e6`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 8.10 | 1739 |
| node-idempotency | True | True | 22.10 | 5582 |
| go-worker-pool | True | True | 91.40 | 9256 |
| go-transfer-ledger | False | False | 53.90 | 8433 |
| statement-redact | False | False | 74.70 | 11992 |
| stock-transfer | True | True | 1.60 | 309 |
| payment-recovery | True | True | 4.10 | 836 |
| ticket-routing | True | True | 1.40 | 219 |
| evidence-revisions | True | True | 1.40 | 278 |
| multilingual-evidence | True | True | 1.70 | 327 |
| long-context-retrieval | True | True | 2.70 | 250 |
| security-boundary | False | True | 7.60 | 1088 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.33332 | 3.79 | 0 | 11.41 |
| Long 32K doc | 31,466 | 0.62135 | 1.86 | 0 | 5.86 |
| Overall | 55,671 | 0.93091 | 2.54 | 0 | 17.26 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 119.87 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 9.30 |
| 32768 | 38,153 | 6/6 | 16.88 |
| 65536 | 76,233 | 6/6 | 32.22 |
| 131072 | 144,573 | 6/6 | 61.47 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 284.97 | 11.58 | 3276 | 4/5 |
| prose | 158.33 | 12.13 | 1890 | 5/5 |
| structured | 455.33 | 2.70 | 1186 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 190.49 | 214.53 | 0.10 |
| 2 | 232.37 | 133.92 | 0.14 |
| 4 | 335.81 | 100.55 | 0.23 |
| 8 | 498.29 | 71.96 | 0.39 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 12.46 | 2.33, 2.65, 2.97, 3.29 | 0.82 | True |
| 1 | 11.59 | 1.35, 1.63, 1.93, 2.23 | 0.77 | True |
| 2 | 12.27 | 1.52, 1.80, 2.07, 2.38 | 0.77 | True |
| 3 | 11.57 | 1.35, 1.63, 1.92, 2.22 | 0.77 | True |

Median measured wall time **11.59 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.58 | 14,012.42 | 0.00 | 3,013,980.87 | zero cached tokens reported |
| 32768 | 2.18 | 15,046.25 | 0.00 | 7,332,289.10 | zero cached tokens reported |
| 65536 | 4.30 | 15,242.80 | 0.01 | 9,436,429.09 | zero cached tokens reported |
| 131072 | 8.71 | 15,041.06 | 0.01 | 12,708,163.66 | zero cached tokens reported |
| 262144 | 17.95 | 14,607.72 | 0.02 | 14,550,621.67 | zero cached tokens reported |
