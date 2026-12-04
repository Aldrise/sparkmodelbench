# Qwen4-35B-A3B · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · Basalt 0.6.2 (Maxrio9/basalt qwen4-nvfp4-gb10 @ d77c9e3c4a; Qwen4-Basalt-NVFP4 @ 949e5e2d)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `58fa117e33db`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 19.10 | 1269 |
| node-idempotency | True | True | 19.80 | 2364 |
| go-worker-pool | True | True | 83.60 | 5057 |
| go-transfer-ledger | True | True | 102.10 | 4236 |
| statement-redact | False | True | 36.60 | 3209 |
| stock-transfer | True | True | 6.60 | 427 |
| payment-recovery | True | True | 8.60 | 719 |
| ticket-routing | True | True | 3.10 | 181 |
| evidence-revisions | True | True | 4.10 | 307 |
| multilingual-evidence | True | True | 3.80 | 304 |
| long-context-retrieval | True | True | 5.10 | 91 |
| security-boundary | False | True | 12.80 | 1160 |

## Enntity · distribution fidelity (prompt-logprob NLL)

Unsupported: echo: server response omitted echo prompt logprobs; prompt_logprobs: server response omitted prompt_logprobs prompt logprobs; sglang_generate: HTTP 404: {"error": {"message": "not found"}}.

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 405.66 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 27.67 |
| 32768 | 38,153 | 6/6 | 53.37 |
| 65536 | 76,233 | 6/6 | 108.88 |
| 131072 | 144,573 | 6/6 | 215.74 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 170.96 | 45.69 | 7703 | 4/5 |
| prose | 92.74 | 16.51 | 1542 | 5/5 |
| structured | 274.36 | 3.06 | 760 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 132.61 | 157.36 | 0.31 |
| 2 | 153.94 | 91.44 | 0.48 |
| 4 | 196.28 | 64.16 | 1.22 |
| 8 | 201.84 | 32.85 | 2.37 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 25.84 | 4.21, 15.84, 14.84, 13.84 | 12.59 | True |
| 1 | 25.66 | 4.21, 15.82, 14.82, 13.82 | 12.59 | True |
| 2 | 25.58 | 4.21, 15.83, 14.84, 13.84 | 12.58 | True |
| 3 | 25.49 | 4.21, 15.79, 14.79, 13.79 | 12.56 | True |

Median measured wall time **25.58 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|

**prefill harness error** — HTTP Error 400: Bad Request
