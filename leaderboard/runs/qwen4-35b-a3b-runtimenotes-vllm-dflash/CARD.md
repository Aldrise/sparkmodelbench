# qwen4-35b-a3b · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · vLLM 0.1.dev26393+gf247de72b (vllm/vllm-openai:qwen4) + ailab overlays: GB10 skinny-GEMM plans for Qwen 4's BF16 shapes, pico12 (pico by Andy Shu, knapcio's bindings, MIT), launch script c1876a762736

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `8077f15f3a45`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 17.00 | 959 |
| node-idempotency | True | True | 35.70 | 2196 |
| go-worker-pool | True | True | 70.90 | 2866 |
| go-transfer-ledger | True | True | 99.30 | 3733 |
| statement-redact | False | True | 44.50 | 2131 |
| stock-transfer | True | True | 7.40 | 311 |
| payment-recovery | True | True | 12.70 | 581 |
| ticket-routing | True | True | 4.40 | 191 |
| evidence-revisions | True | True | 6.10 | 250 |
| multilingual-evidence | True | True | 6.60 | 267 |
| long-context-retrieval | True | True | 7.40 | 113 |
| security-boundary | False | True | 17.70 | 929 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.31654 | 3.73 | 0 | 13.06 |
| Long 32K doc | 31,466 | 0.60769 | 1.84 | 0 | 11.44 |
| Overall | 55,671 | 0.91589 | 2.50 | 0 | 24.50 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 168.32 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 14.92 |
| 32768 | 38,153 | 6/6 | 24.73 |
| 65536 | 76,233 | 6/6 | 44.61 |
| 131072 | 144,573 | 6/6 | 84.06 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 76.44 | 67.26 | 5124 | 5/5 |
| prose | 50.48 | 31.84 | 1553 | 5/5 |
| structured | 102.83 | 9.92 | 997 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 58.93 | 61.56 | 0.20 |
| 2 | 93.51 | 50.91 | 0.23 |
| 4 | 122.26 | 35.42 | 0.36 |
| 8 | 182.19 | 24.47 | 0.40 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 34.10 | 7.23, 11.18, 13.39, 15.18 | 0.86 | True |
| 1 | 32.80 | 7.12, 10.59, 13.00, 14.79 | 0.49 | True |
| 2 | 33.69 | 7.10, 10.54, 12.97, 14.71 | 0.49 | True |
| 3 | 33.62 | 7.12, 10.58, 13.01, 14.79 | 0.49 | True |

Median measured wall time **33.62 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.95 | 4,193.48 | 0.38 | 21,549.84 | unverified |
| 32768 | 7.91 | 4,140.36 | 0.17 | 195,595.99 | unverified |
| 65536 | 15.98 | 4,102.13 | 0.19 | 338,183.99 | unverified |
| 131072 | 32.67 | 4,012.47 | 0.24 | 551,097.81 | unverified |

Outside the declared context limit including output reserve: 262144.
