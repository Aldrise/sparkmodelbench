# qwen4 · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · Basalt fb5945a32 + 10 patches (Blackwellboy/qwen4-be-spark @ 73f01f8)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `3cf33ec287d8`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 7.70 | 891 |
| node-idempotency | True | True | 18.60 | 2922 |
| go-worker-pool | True | True | 40.60 | 2030 |
| go-transfer-ledger | True | True | 65.50 | 3424 |
| statement-redact | False | True | 18.30 | 1732 |
| stock-transfer | True | True | 3.10 | 266 |
| payment-recovery | True | True | 6.90 | 713 |
| ticket-routing | True | True | 2.60 | 208 |
| evidence-revisions | True | True | 2.90 | 284 |
| multilingual-evidence | True | True | 3.10 | 308 |
| long-context-retrieval | True | True | 5.00 | 85 |
| security-boundary | False | True | 7.00 | 682 |

## Enntity · distribution fidelity (prompt-logprob NLL)

Unsupported: echo: server response omitted echo prompt logprobs; prompt_logprobs: server response omitted prompt_logprobs prompt logprobs; sglang_generate: HTTP 404: {"error": {"message": "not found"}}.

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 403.51 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 27.41 |
| 32768 | 38,153 | 6/6 | 53.18 |
| 65536 | 76,233 | 6/6 | 108.53 |
| 131072 | 144,573 | 6/6 | 214.39 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 191.06 | 16.75 | 3169 | 5/5 |
| prose | 109.38 | 15.58 | 1672 | 5/5 |
| structured | 287.76 | 3.62 | 982 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 131.20 | 160.47 | 0.36 |
| 2 | 152.83 | 95.20 | 0.66 |
| 4 | 158.88 | 49.14 | 1.22 |
| 8 | 198.80 | 32.31 | 2.39 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 27.35 | 4.16, 15.68, 14.68, 13.68 | 12.48 | True |
| 1 | 27.09 | 4.16, 15.64, 14.64, 13.64 | 12.45 | True |
| 2 | 27.19 | 4.15, 15.62, 14.62, 13.62 | 12.42 | True |
| 3 | 27.27 | 4.16, 15.63, 14.63, 13.63 | 12.44 | True |

Median measured wall time **27.19 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|

**prefill harness error** — HTTP Error 400: Bad Request
