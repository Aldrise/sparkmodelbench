# qwen4-35b-a3b · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · Tessera 0.5.12 (tesserax 0.5.12 commit=e46cd725bd24e416a929fe5e07ce4d3dd97baaff platform=aarch64-linux features=cuda,rocm)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `093ce78e703b`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 9.50 | 744 |
| node-idempotency | True | True | 21.20 | 1870 |
| go-worker-pool | False | True | 68.60 | 3046 |
| go-transfer-ledger | True | True | 84.30 | 3854 |
| statement-redact | False | True | 137.40 | 11011 |
| stock-transfer | True | True | 5.30 | 446 |
| payment-recovery | True | True | 10.40 | 894 |
| ticket-routing | True | True | 2.80 | 209 |
| evidence-revisions | True | True | 3.10 | 256 |
| multilingual-evidence | True | True | 3.70 | 292 |
| long-context-retrieval | True | True | 7.20 | 90 |
| security-boundary | False | True | 5.90 | 451 |

## Enntity · distribution fidelity (prompt-logprob NLL)

Unsupported: echo: HTTP 400: {"error":{"message":"`echo`: only its neutral value is supported","type":"BadRequestError","param":"echo","code":400}}; prompt_logprobs: server response omitted prompt_logprobs prompt logprobs; sglang_generate: HTTP 404: {"error":{"message":"no such route","type":"NotFoundError","param":null,"code":404}}.

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 176.07 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 14.67 |
| 32768 | 38,153 | 6/6 | 25.19 |
| 65536 | 76,233 | 6/6 | 47.22 |
| 131072 | 144,573 | 6/6 | 88.99 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 93.68 | 68.21 | 6380 | 4/5 |
| prose | 78.21 | 19.12 | 1523 | 5/5 |
| structured | 99.71 | 8.09 | 796 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 84.14 | 88.79 | 0.17 |
| 2 | 126.50 | 69.09 | 0.32 |
| 4 | 188.73 | 51.44 | 0.37 |
| 8 | 222.45 | 32.71 | 0.75 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 32.92 | 5.88, 10.74, 16.12, 21.39 | 0.45 | True |
| 1 | 31.30 | 5.87, 10.50, 15.20, 19.99 | 0.34 | True |
| 2 | 30.60 | 5.22, 9.82, 14.56, 19.37 | 0.34 | True |
| 3 | 30.82 | 5.19, 9.80, 14.53, 19.28 | 0.33 | True |

Median measured wall time **30.82 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.23 | 3,666.51 | 0.05 | 162,814.27 | zero cached tokens reported |
| 32768 | 8.73 | 3,754.30 | 0.05 | 606,646.30 | zero cached tokens reported |
| 65536 | 17.70 | 3,703.00 | 0.06 | 1,151,997.75 | zero cached tokens reported |
| 131072 | 36.47 | 3,593.63 | 0.06 | 2,055,870.13 | zero cached tokens reported |
| 262144 | 80.88 | 3,241.36 | 0.07 | 3,704,377.81 | zero cached tokens reported |
