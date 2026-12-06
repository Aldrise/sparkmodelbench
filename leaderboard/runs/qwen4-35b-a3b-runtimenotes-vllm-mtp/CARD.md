# qwen4-35b-a3b · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · vLLM 0.1.dev26393+gf247de72b (vllm/vllm-openai:qwen4) + ailab overlays: GB10 skinny-GEMM plans for Qwen 4's BF16 shapes, pico12 (pico by Andy Shu, knapcio's bindings, MIT), launch script c1876a762736

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `8077f15f3a45`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 17.50 | 816 |
| node-idempotency | True | True | 34.70 | 1862 |
| go-worker-pool | False | True | 74.70 | 2667 |
| go-transfer-ledger | True | True | 82.80 | 2672 |
| statement-redact | False | True | 33.20 | 1486 |
| stock-transfer | True | True | 10.00 | 477 |
| payment-recovery | True | True | 14.70 | 747 |
| ticket-routing | True | True | 4.20 | 189 |
| evidence-revisions | True | True | 5.10 | 249 |
| multilingual-evidence | True | True | 5.40 | 267 |
| long-context-retrieval | True | True | 8.10 | 98 |
| security-boundary | False | True | 13.00 | 658 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.31654 | 3.73 | 0 | 14.16 |
| Long 32K doc | 31,466 | 0.60795 | 1.84 | 0 | 11.45 |
| Overall | 55,671 | 0.91604 | 2.50 | 0 | 25.61 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 177.59 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 15.94 |
| 32768 | 38,153 | 6/6 | 26.35 |
| 65536 | 76,233 | 6/6 | 47.56 |
| 131072 | 144,573 | 6/6 | 87.74 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 58.11 | 105.28 | 6091 | 5/5 |
| prose | 51.94 | 33.70 | 1730 | 5/5 |
| structured | 61.66 | 16.37 | 997 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 56.27 | 59.12 | 0.23 |
| 2 | 81.59 | 43.22 | 0.25 |
| 4 | 121.33 | 31.56 | 0.34 |
| 8 | 175.40 | 23.09 | 0.40 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 33.12 | 7.50, 11.17, 13.63, 15.13 | 0.50 | True |
| 1 | 32.30 | 7.37, 10.97, 13.36, 14.82 | 0.50 | True |
| 2 | 32.67 | 7.30, 10.78, 13.18, 14.64 | 0.49 | True |
| 3 | 32.31 | 7.30, 10.79, 13.22, 14.67 | 0.48 | True |

Median measured wall time **32.31 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.99 | 4,120.86 | 0.39 | 21,171.68 | unverified |
| 32768 | 8.13 | 4,031.86 | 0.28 | 118,220.49 | unverified |
| 65536 | 16.70 | 3,924.71 | 0.13 | 492,111.76 | unverified |
| 131072 | 34.46 | 3,803.93 | 0.16 | 813,879.26 | unverified |

Outside the declared context limit including output reserve: 262144.
