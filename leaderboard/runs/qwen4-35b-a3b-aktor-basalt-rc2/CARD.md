# Qwen4-35B-A3B · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · Basalt Unified RC2 (Maxrio9/basalt qwen4-nvfp4-gb10 @ cea5baa; aktor-lab/Qwen4-Basalt-NVFP4 @ 9c729c85)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `093ce78e703b`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 10.10 | 1064 |
| node-idempotency | True | True | 38.80 | 5026 |
| go-worker-pool | False | True | 47.90 | 2545 |
| go-transfer-ledger | True | True | 117.90 | 7021 |
| statement-redact | False | True | 45.40 | 4062 |
| stock-transfer | True | True | 6.50 | 432 |
| payment-recovery | True | True | 7.10 | 637 |
| ticket-routing | True | True | 3.10 | 188 |
| evidence-revisions | True | True | 3.70 | 281 |
| multilingual-evidence | True | True | 3.90 | 312 |
| long-context-retrieval | True | True | 5.20 | 91 |
| security-boundary | False | True | 11.10 | 979 |

## Enntity · distribution fidelity (prompt-logprob NLL)

Unsupported: echo: server response omitted echo prompt logprobs; prompt_logprobs: server response omitted prompt_logprobs prompt logprobs; sglang_generate: HTTP 404: {"error": {"message": "not found"}}.

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 409.70 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 28.15 |
| 32768 | 38,153 | 6/6 | 53.80 |
| 65536 | 76,233 | 6/6 | 110.17 |
| 131072 | 144,573 | 6/6 | 217.58 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 175.00 | 35.93 | 5697 | 4/5 |
| prose | 92.68 | 17.57 | 1538 | 5/5 |
| structured | 283.32 | 4.16 | 1098 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 128.92 | 151.79 | 0.31 |
| 2 | 156.70 | 93.38 | 0.59 |
| 4 | 198.03 | 65.01 | 1.21 |
| 8 | 207.34 | 34.07 | 2.35 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 25.62 | 4.28, 16.16, 15.16, 14.16 | 12.83 | True |
| 1 | 25.74 | 4.28, 16.08, 15.08, 14.08 | 12.78 | True |
| 2 | 25.81 | 4.28, 16.11, 10.83, 14.11 | 12.81 | True |
| 3 | 26.45 | 4.27, 16.08, 15.08, 14.08 | 12.79 | True |

Median measured wall time **25.81 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|

**prefill harness error** — HTTP Error 400: Bad Request
