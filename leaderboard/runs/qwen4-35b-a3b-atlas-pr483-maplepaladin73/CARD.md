# qwen4-35b-a3b · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB unified memory) · Atlas-Inf/atlas PR #483 (d1de4509, integrates #462-#470, ATLAS_TARGET_MODEL=qwen4-35b-a3b ATLAS_TARGET_QUANT=nvfp4)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `4fbfa9427452`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | False | 300.70 | 9171 |
| node-idempotency | True | True | 53.70 | 4527 |
| go-worker-pool | True | False | 2,789.00 | 10707 |
| go-transfer-ledger | True | False | 5,088.60 | 11045 |
| statement-redact | False | False | 121.30 | 9159 |
| stock-transfer | False | False | 300.80 | 17633 |
| payment-recovery | True | True | 17.40 | 1034 |
| ticket-routing | True | True | 5.50 | 193 |
| evidence-revisions | True | True | 7.40 | 283 |
| multilingual-evidence | True | True | 7.50 | 377 |
| long-context-retrieval | True | True | 5.90 | 202 |
| security-boundary | False | True | 4.80 | 378 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32337 | 3.76 | 0 | 30.91 |
| Long 32K doc | 31,466 | 0.61377 | 1.85 | 0 | 32.95 |
| Overall | 55,671 | 0.92229 | 2.52 | 0 | 63.86 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 132.32 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 9.22 |
| 32768 | 38,153 | 6/6 | 16.25 |
| 65536 | 76,233 | 6/6 | 33.23 |
| 131072 | 144,573 | 6/6 | 73.62 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 136.96 | 30.49 | 4219 | 5/5 |
| prose | 79.41 | 18.46 | 1497 | 5/5 |
| structured | 227.09 | 4.93 | 1098 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 112.60 | 120.00 | 0.14 |
| 2 | 164.49 | 87.12 | 0.20 |
| 4 | 204.49 | 61.08 | 0.22 |
| 8 | 277.13 | 41.22 | 0.57 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 24.68 | 3.09, 11.07, 10.56, 8.59 | 8.03 | True |
| 1 | 25.02 | 3.11, 11.07, 10.55, 8.59 | 8.02 | True |
| 2 | 24.44 | 3.11, 11.10, 10.59, 8.63 | 8.05 | True |
| 3 | 23.53 | 3.10, 11.09, 10.57, 8.61 | 8.04 | True |

Median measured wall time **24.44 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.54 | 5,327.94 | 0.08 | 105,660.96 | zero cached tokens reported |
| 32768 | 6.05 | 5,420.09 | 0.09 | 387,759.45 | zero cached tokens reported |
| 65536 | 12.66 | 5,175.11 | 0.09 | 714,779.63 | zero cached tokens reported |
| 131072 | 28.87 | 4,539.41 | 0.10 | 1,251,773.96 | zero cached tokens reported |

Outside the declared context limit including output reserve: 262144.
