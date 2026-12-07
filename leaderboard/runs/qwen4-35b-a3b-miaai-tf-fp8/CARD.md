# Qwen4-35B-FP8 · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · TensorFold Zig flashnext + MiaAI-Lab FP8G kernels (MiaAI-Lab/Qwen4-35B-FP8-DGX-Spark @ 0add00a)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `3cf33ec287d8`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 12.10 | 862 |
| node-idempotency | True | True | 21.50 | 1476 |
| go-worker-pool | False | True | 54.80 | 2352 |
| go-transfer-ledger | True | True | 80.50 | 3527 |
| statement-redact | False | False | 160.50 | 8859 |
| stock-transfer | True | True | 5.70 | 323 |
| payment-recovery | True | True | 12.10 | 808 |
| ticket-routing | True | True | 4.40 | 251 |
| evidence-revisions | True | True | 4.50 | 294 |
| multilingual-evidence | True | True | 4.50 | 323 |
| long-context-retrieval | True | True | 10.00 | 171 |
| security-boundary | False | True | 22.60 | 1099 |

## Enntity · distribution fidelity (prompt-logprob NLL)

Unsupported: echo: HTTP 400: {"error": {"message": "logprobs are not supported by this model or backend", "type": "invalid_request_error"}}; prompt_logprobs: HTTP 400: {"error": {"message": "prompt_logprobs are not supported by this model or backend", "type": "invalid_request_error"}}; sglang_generate: HTTP 404: {"error": {"message": "unknown path /generate"}}.

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 335.10 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 24.03 |
| 32768 | 38,153 | 6/6 | 45.49 |
| 65536 | 76,233 | 6/6 | 90.25 |
| 131072 | 144,573 | 6/6 | 175.33 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 95.54 | 38.45 | 3191 | 5/5 |
| prose | 51.52 | 23.41 | 1190 | 5/5 |
| structured | 192.49 | 6.30 | 997 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 90.60 | 97.15 | 0.20 |
| 2 | 114.77 | 62.83 | 0.37 |
| 4 | 152.66 | 46.42 | 0.73 |
| 8 | 188.29 | 31.93 | 1.43 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 31.80 | 3.51, 5.97, 8.43, 10.90 | 10.48 | True |
| 1 | 31.99 | 3.46, 5.93, 8.38, 10.85 | 10.48 | True |
| 2 | 29.76 | 3.46, 5.92, 8.37, 10.82 | 10.40 | True |
| 3 | 29.02 | 3.46, 5.91, 8.37, 10.82 | 10.43 | True |

Median measured wall time **29.76 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|

**prefill harness error** — HTTP Error 400: Bad Request
