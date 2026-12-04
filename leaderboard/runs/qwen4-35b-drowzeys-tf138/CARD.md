# serve · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB unified memory, driver 580.173.02, CUDA 13.0, kernel 6.17.0-1029-nvidia) · drowzeys/keys-TF-Qwen4-35B-NVFP4-DFlash2-DGX-Spark @ 439809d (TensorFold Native 1.3.8 / c05d9ff3 + 4 patches, prebuilt v1.0 release)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v2` · suite `58fa117e33db`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 18.30 | 1334 |
| node-idempotency | True | True | 31.70 | 2740 |
| go-worker-pool | False | True | 144.30 | 3437 |
| go-transfer-ledger | True | True | 123.20 | 4390 |
| statement-redact | False | False | 119.70 | 8493 |
| stock-transfer | True | True | 5.90 | 408 |
| payment-recovery | True | True | 9.00 | 638 |
| ticket-routing | True | True | 3.50 | 221 |
| evidence-revisions | True | True | 4.00 | 273 |
| multilingual-evidence | True | True | 4.10 | 293 |
| long-context-retrieval | True | True | 6.00 | 88 |
| security-boundary | False | True | 17.10 | 965 |

## Enntity · distribution fidelity (prompt-logprob NLL)

Unsupported: echo: HTTP 400: {"error": {"message": "logprobs are not supported by this model or backend", "type": "invalid_request_error"}}; prompt_logprobs: HTTP 400: {"error": {"message": "prompt_logprobs are not supported by this model or backend", "type": "invalid_request_error"}}; sglang_generate: HTTP 404: {"error": {"message": "unknown path /generate"}}.

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 478.72 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 31.89 |
| 32768 | 38,153 | 6/6 | 62.12 |
| 65536 | 76,233 | 6/6 | 127.06 |
| 131072 | 144,573 | 6/6 | 257.65 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 111.74 | 28.27 | 2982 | 5/5 |
| prose | 59.82 | 29.40 | 1662 | 5/5 |
| structured | 179.85 | 4.56 | 797 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 88.94 | 94.35 | 0.17 |
| 2 | 128.90 | 72.17 | 0.31 |
| 4 | 189.50 | 54.88 | 0.58 |
| 8 | 197.57 | 30.57 | 1.16 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 30.05 | 4.64, 8.29, 11.94, 15.58 | 14.02 | True |
| 1 | 30.31 | 4.65, 8.29, 11.94, 15.58 | 14.01 | True |
| 2 | 30.79 | 4.63, 8.27, 11.90, 15.54 | 13.99 | True |
| 3 | 30.09 | 4.63, 8.28, 11.92, 15.56 | 14.01 | True |

Median measured wall time **30.31 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|

**prefill harness error** — HTTP Error 400: Bad Request
