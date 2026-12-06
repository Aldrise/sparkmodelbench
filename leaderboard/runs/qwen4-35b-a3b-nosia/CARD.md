# Qwen4-35B-A3B-FP8 · SparkModelBench

1 x NVIDIA DGX Spark, NVIDIA GB10 Grace Blackwell, 128 GiB unified LPDDR5X · TensorFold Native 1.2.7 (CUDA), upstream 93a2e93ecebff8aa52b88e58c5dd222516e69c5f with the dflash2-1m patch set 24124bcc6630

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `8077f15f3a45`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 8.20 | 976 |
| node-idempotency | True | True | 21.10 | 2898 |
| go-worker-pool | True | True | 39.80 | 1923 |
| go-transfer-ledger | True | True | 49.30 | 3307 |
| statement-redact | False | True | 36.00 | 3572 |
| stock-transfer | True | True | 4.10 | 443 |
| payment-recovery | True | True | 5.00 | 561 |
| ticket-routing | True | True | 2.30 | 202 |
| evidence-revisions | True | True | 2.50 | 285 |
| multilingual-evidence | True | True | 2.80 | 302 |
| long-context-retrieval | True | True | 4.80 | 97 |
| security-boundary | False | True | 9.50 | 965 |

## Enntity · distribution fidelity (prompt-logprob NLL)

Unsupported: echo: HTTP 400: {"error": {"message": "logprobs are not supported by this model or backend", "type": "invalid_request_error"}}; prompt_logprobs: HTTP 400: {"error": {"message": "prompt_logprobs are not supported by this model or backend", "type": "invalid_request_error"}}; sglang_generate: HTTP 404: {"error": {"message": "unknown path /generate"}}.

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 332.53 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 19.64 |
| 32768 | 38,153 | 6/6 | 30.58 |
| 65536 | 76,233 | 6/6 | 85.63 |
| 131072 | 144,573 | 6/6 | 196.68 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 177.03 | 17.38 | 3060 | 5/5 |
| prose | 96.27 | 12.50 | 1211 | 5/5 |
| structured | 283.95 | 2.90 | 797 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 126.59 | 134.31 | 0.10 |
| 2 | 193.52 | 107.04 | 0.21 |
| 4 | 194.96 | 105.08 | 1.27 |
| 8 | 184.58 | 101.39 | 4.29 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 28.85 | 4.27, 7.40, 15.06, 19.96 | 4.17 | True |
| 1 | 27.74 | 3.90, 6.97, 14.62, 18.96 | 4.16 | True |
| 2 | 28.59 | 3.93, 7.05, 14.38, 19.29 | 4.17 | True |
| 3 | 28.76 | 3.96, 7.08, 14.68, 19.94 | 4.17 | True |

Median measured wall time **28.59 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.85 | 4,415.60 | 0.04 | 188,269.90 | zero cached tokens reported |
| 32768 | 7.10 | 4,614.68 | 0.07 | 495,816.25 | zero cached tokens reported |
| 65536 | 14.29 | 4,585.86 | 0.09 | 723,547.08 | zero cached tokens reported |
| 131072 | 28.97 | 4,523.70 | 0.15 | 890,065.94 | zero cached tokens reported |
| 262144 | 61.02 | 4,295.91 | 0.24 | 1,091,707.17 | zero cached tokens reported |
