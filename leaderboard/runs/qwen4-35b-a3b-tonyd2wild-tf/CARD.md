# qwen4-35b-a3b-nvfp4 · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · TensorFold Native v1.2 (drowzeys 9-patch sm_121 + tonyd2wild/Qwen4-35B-A3B-DGX-Spark @ 404deca lossless profile)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `093ce78e703b`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 18.20 | 1334 |
| node-idempotency | True | True | 31.60 | 2740 |
| go-worker-pool | False | True | 148.30 | 3815 |
| go-transfer-ledger | True | True | 95.10 | 3661 |
| statement-redact | False | False | 118.60 | 8493 |
| stock-transfer | True | True | 5.90 | 408 |
| payment-recovery | True | True | 9.00 | 638 |
| ticket-routing | True | True | 3.50 | 221 |
| evidence-revisions | True | True | 3.90 | 273 |
| multilingual-evidence | True | True | 4.10 | 293 |
| long-context-retrieval | True | True | 5.60 | 88 |
| security-boundary | False | True | 17.10 | 965 |

## Enntity · distribution fidelity (prompt-logprob NLL)

Unsupported: echo: HTTP 400: {"error": {"message": "logprobs are not supported by this model or backend", "type": "invalid_request_error"}}; prompt_logprobs: HTTP 400: {"error": {"message": "prompt_logprobs are not supported by this model or backend", "type": "invalid_request_error"}}; sglang_generate: HTTP 404: {"error": {"message": "unknown path /generate"}}.

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 440.33 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 29.50 |
| 32768 | 38,153 | 6/6 | 57.43 |
| 65536 | 76,233 | 6/6 | 117.18 |
| 131072 | 144,573 | 6/6 | 236.22 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 111.95 | 25.89 | 2828 | 5/5 |
| prose | 58.58 | 28.21 | 1672 | 5/5 |
| structured | 183.21 | 4.52 | 797 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 79.56 | 84.02 | 0.18 |
| 2 | 123.27 | 68.24 | 0.33 |
| 4 | 185.09 | 54.23 | 0.61 |
| 8 | 196.06 | 32.18 | 1.25 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 29.00 | 4.32, 7.73, 11.12, 14.52 | 13.27 | True |
| 1 | 28.54 | 4.33, 7.72, 11.10, 14.49 | 13.23 | True |
| 2 | 28.03 | 4.33, 7.71, 11.09, 14.47 | 13.22 | True |
| 3 | 28.42 | 4.33, 7.71, 11.09, 14.47 | 13.21 | True |

Median measured wall time **28.42 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|

**prefill harness error** — HTTP Error 400: Bad Request
