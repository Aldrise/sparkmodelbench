# inkling-2-mini · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · vLLM 0.1.dev25855+g7cb5dae22 (vllm/vllm-openai, Inkling 2 Mini image) + ailab overlays: tonyd2wild's DFlash2 files, vLLM PR #69288, sxuff's gemv_q8, prefill expert GEMM, pico12 (pico by Andy Shu, knapcio's packaging, MIT), certified head (knapcio, MIT); launch script bbc3e1e76ff6

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `8077f15f3a45`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 11.60 | 1102 |
| node-idempotency | True | True | 21.90 | 2101 |
| go-worker-pool | True | True | 65.30 | 3341 |
| go-transfer-ledger | False | True | 58.40 | 3131 |
| statement-redact | False | True | 59.70 | 4052 |
| stock-transfer | True | True | 3.60 | 287 |
| payment-recovery | True | True | 4.50 | 415 |
| ticket-routing | True | True | 2.70 | 172 |
| evidence-revisions | True | True | 4.40 | 399 |
| multilingual-evidence | True | True | 5.30 | 482 |
| long-context-retrieval | True | True | 6.90 | 215 |
| security-boundary | True | True | 8.90 | 559 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 29,490 | 1.09634 | 2.99 | 0 | 15.62 |
| Long 32K doc | 42,107 | 0.44240 | 1.56 | 0 | 16.83 |
| Overall | 71,597 | 0.71175 | 2.04 | 0 | 32.45 |

## Enntity · long-context 2-hop needles

Overall: **22/24** (91.67%) in 226.87 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,584 | 6/6 | 17.92 |
| 32768 | 19,104 | 6/6 | 22.59 |
| 65536 | 38,144 | 6/6 | 37.83 |
| 131072 | 72,314 | 4/6 | 148.53 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 93.13 | 39.10 | 3556 | 5/5 |
| prose | 57.12 | 21.18 | 1191 | 5/5 |
| structured | 142.49 | 7.34 | 1014 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 67.42 | 70.89 | 0.20 |
| 2 | 99.82 | 53.96 | 0.29 |
| 4 | 144.93 | 39.89 | 0.39 |
| 8 | 224.81 | 30.79 | 0.48 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 29.69 | —, —, —, — | — | False |
| 1 | 29.84 | —, —, 26.97, 23.74 | 0.10 | False |
| 2 | 31.02 | —, —, —, 21.68 | 0.10 | False |
| 3 | 30.26 | —, —, —, 25.90 | 0.09 | False |

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.31 | 3,545.90 | 0.18 | 46,148.99 | zero cached tokens reported |
| 32768 | 9.90 | 3,309.44 | 0.17 | 194,495.39 | zero cached tokens reported |
| 65536 | 22.90 | 2,861.66 | 0.18 | 362,548.06 | zero cached tokens reported |
| 131072 | 55.20 | 2,374.70 | 0.24 | 539,506.40 | zero cached tokens reported |

Outside the declared context limit including output reserve: 262144.
