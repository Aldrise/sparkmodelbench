# qwen4-35b-a3b · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · vLLM 0.1.dev26393+gf247de72b (vllm/vllm-openai:qwen4) + ailab overlays: GB10 skinny-GEMM plans for Qwen 4's BF16 shapes, pico12 (pico by Andy Shu, knapcio's bindings, MIT), launch script 08323a21a42f

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `8077f15f3a45`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 17.00 | 816 |
| node-idempotency | True | True | 33.90 | 1853 |
| go-worker-pool | False | False | 209.90 | 10954 |
| go-transfer-ledger | True | True | 98.50 | 3153 |
| statement-redact | False | True | 43.30 | 2083 |
| stock-transfer | True | True | 9.80 | 477 |
| payment-recovery | True | True | 14.50 | 747 |
| ticket-routing | True | True | 4.10 | 189 |
| evidence-revisions | True | True | 5.10 | 249 |
| multilingual-evidence | True | True | 5.30 | 267 |
| long-context-retrieval | True | True | 8.20 | 110 |
| security-boundary | False | True | 12.80 | 658 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.31654 | 3.73 | 0 | 13.31 |
| Long 32K doc | 31,466 | 0.60807 | 1.84 | 0 | 10.99 |
| Overall | 55,671 | 0.91611 | 2.50 | 0 | 24.30 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 176.02 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 15.77 |
| 32768 | 38,153 | 6/6 | 25.84 |
| 65536 | 76,233 | 6/6 | 47.06 |
| 131072 | 144,573 | 6/6 | 87.35 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 59.73 | 119.18 | 7066 | 5/5 |
| prose | 53.01 | 33.01 | 1730 | 5/5 |
| structured | 62.79 | 16.07 | 997 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 57.16 | 59.60 | 0.23 |
| 2 | 84.03 | 43.93 | 0.22 |
| 4 | 123.67 | 32.08 | 0.29 |
| 8 | 178.67 | 23.50 | 0.38 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 32.27 | 7.44, 11.04, 13.51, 15.03 | 0.49 | True |
| 1 | 31.56 | 7.27, 10.74, 13.13, 14.55 | 0.48 | True |
| 2 | 31.35 | 7.25, 10.72, 13.10, 14.53 | 0.49 | True |
| 3 | 31.30 | 7.26, 10.74, 13.14, 14.62 | 0.49 | True |

Median measured wall time **31.35 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.98 | 4,143.08 | 0.38 | 21,417.38 | zero cached tokens reported |
| 32768 | 8.11 | 4,040.32 | 0.27 | 119,701.77 | zero cached tokens reported |
| 65536 | 16.62 | 3,943.73 | 0.13 | 488,447.66 | zero cached tokens reported |
| 131072 | 34.12 | 3,841.28 | 0.15 | 845,260.44 | zero cached tokens reported |

Outside the declared context limit including output reserve: 262144.
