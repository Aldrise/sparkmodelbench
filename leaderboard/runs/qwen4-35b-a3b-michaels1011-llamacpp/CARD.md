# Qwen4-35B-A3B · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · llama.cpp (7f6ead1, MichaelS1011 Q8 + DFlash2 recipe)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `093ce78e703b`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 30.60 | 1374 |
| node-idempotency | True | True | 40.80 | 2020 |
| go-worker-pool | True | True | 187.70 | 3917 |
| go-transfer-ledger | True | True | 133.50 | 5075 |
| statement-redact | False | False | 211.40 | 8375 |
| stock-transfer | True | True | 10.40 | 427 |
| payment-recovery | True | True | 22.10 | 821 |
| ticket-routing | True | True | 7.60 | 267 |
| evidence-revisions | True | True | 8.10 | 289 |
| multilingual-evidence | True | True | 8.60 | 311 |
| long-context-retrieval | True | True | 11.20 | 110 |
| security-boundary | False | True | 21.50 | 786 |

## Enntity · distribution fidelity (prompt-logprob NLL)

Unsupported: echo: server did not echo prompt token logprobs; prompt_logprobs: server response omitted prompt_logprobs prompt logprobs; sglang_generate: HTTP 404: {"error":{"message":"File Not Found","type":"not_found_error","code":404}}.

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 332.01 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 27.39 |
| 32768 | 38,153 | 6/6 | 46.80 |
| 65536 | 76,233 | 6/6 | 87.56 |
| 131072 | 144,573 | 6/6 | 170.26 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 53.02 | 99.51 | 5346 | 4/5 |
| prose | 39.60 | 45.78 | 1816 | 5/5 |
| structured | 76.10 | 13.34 | 798 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 46.03 | 48.18 | 0.28 |
| 2 | 51.68 | 28.02 | 0.68 |
| 4 | 55.05 | 15.10 | 1.19 |
| 8 | 54.12 | 14.42 | 9.57 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 69.99 | 29.39, 34.59, 15.46, 24.38 | 2.19 | True |
| 1 | 69.16 | 12.17, 29.61, 34.61, 19.44 | 2.14 | True |
| 2 | 68.55 | 36.39, 15.40, 24.37, 32.11 | 2.14 | True |
| 3 | 71.72 | 11.99, 21.25, 34.43, 27.37 | 2.12 | True |

Median measured wall time **69.16 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|

**prefill harness error** — tokenizer returned an empty prefix or prefill unit
