# qwen4-35b-a3b · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · Tessera tesserax 0.6.0 commit=3b47672168c029fac568198ac51276168b71b600 platform=aarch64-linux features=cuda,rocm (kindlingai/recipes @ e99fb20 GB10 Arm D + MTP-3)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `8077f15f3a45`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 10.30 | 895 |
| node-idempotency | True | True | 21.10 | 2102 |
| go-worker-pool | True | True | 55.50 | 3065 |
| go-transfer-ledger | True | True | 70.50 | 3660 |
| statement-redact | False | True | 79.30 | 6550 |
| stock-transfer | True | True | 4.30 | 360 |
| payment-recovery | True | True | 6.90 | 636 |
| ticket-routing | True | True | 3.80 | 306 |
| evidence-revisions | True | True | 2.90 | 278 |
| multilingual-evidence | True | True | 3.40 | 297 |
| long-context-retrieval | True | True | 6.60 | 50 |
| security-boundary | False | True | 13.40 | 1035 |

## Enntity · distribution fidelity (prompt-logprob NLL)

Unsupported: echo: HTTP 400: {"error":{"message":"`echo`: only its neutral value is supported","type":"BadRequestError","param":"echo","code":400}}; prompt_logprobs: server response omitted prompt_logprobs prompt logprobs; sglang_generate: HTTP 404: {"error":{"message":"no such route","type":"NotFoundError","param":null,"code":404}}.

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 179.53 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 14.11 |
| 32768 | 38,153 | 6/6 | 26.33 |
| 65536 | 76,233 | 6/6 | 48.86 |
| 131072 | 144,573 | 6/6 | 90.23 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 105.54 | 34.81 | 3311 | 5/5 |
| prose | 77.97 | 18.95 | 1464 | 5/5 |
| structured | 103.61 | 7.79 | 796 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 88.21 | 94.39 | 0.20 |
| 2 | 135.65 | 74.55 | 0.38 |
| 4 | 193.40 | 54.67 | 0.43 |
| 8 | 237.30 | 34.21 | 0.85 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 31.90 | 6.04, 10.86, 15.97, 21.07 | 0.37 | True |
| 1 | 32.57 | 5.80, 10.52, 15.45, 20.41 | 1.04 | True |
| 2 | 31.09 | 5.31, 10.02, 14.93, 19.91 | 0.34 | True |
| 3 | 30.87 | 5.31, 10.04, 14.91, 19.89 | 0.34 | True |

Median measured wall time **31.09 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.29 | 3,582.63 | 0.06 | 142,410.12 | zero cached tokens reported |
| 32768 | 8.98 | 3,649.62 | 0.06 | 527,189.65 | zero cached tokens reported |
| 65536 | 18.06 | 3,629.13 | 0.06 | 1,044,714.73 | zero cached tokens reported |
| 131072 | 36.97 | 3,545.28 | 0.07 | 1,913,823.06 | zero cached tokens reported |
| 262144 | 78.12 | 3,355.73 | 0.07 | 3,545,648.82 | zero cached tokens reported |
