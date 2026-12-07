# Qwen4-35B-A3B-LEX4-v3 · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · vLLM (vllm/vllm-openai:qwen4-arm64-cu132) + Lex4 v3 Blackwell SM121a plugin (mma_v14)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `6857d72a1d17`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 9.60 | 961 |
| node-idempotency | True | True | 16.10 | 1909 |
| go-worker-pool | True | True | 61.90 | 2621 |
| go-transfer-ledger | True | True | 134.30 | 10538 |
| statement-redact | False | True | 37.30 | 3353 |
| stock-transfer | True | True | 3.90 | 286 |
| payment-recovery | True | True | 8.50 | 770 |
| ticket-routing | True | True | 2.60 | 202 |
| evidence-revisions | True | True | 3.30 | 236 |
| multilingual-evidence | True | True | 3.40 | 245 |
| long-context-retrieval | True | True | 4.20 | 109 |
| security-boundary | False | True | 17.10 | 1510 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32011 | 3.74 | 0 | 10.45 |
| Long 32K doc | 31,466 | 0.61274 | 1.85 | 0 | 6.76 |
| Overall | 55,671 | 0.92029 | 2.51 | 0 | 17.21 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 143.84 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 8.42 |
| 32768 | 38,153 | 6/6 | 27.90 |
| 65536 | 76,233 | 6/6 | 54.46 |
| 131072 | 144,573 | 6/6 | 53.06 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 149.19 | 23.76 | 3626 | 5/5 |
| prose | 90.66 | 18.76 | 1671 | 5/5 |
| structured | 267.20 | 3.86 | 997 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 125.18 | 135.19 | 0.15 |
| 2 | 163.19 | 92.47 | 0.20 |
| 4 | 265.61 | 73.96 | 0.26 |
| 8 | 364.10 | 54.85 | 0.36 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 20.58 | 6.43, 8.28, 10.02, 9.56 | 1.43 | True |
| 1 | 20.23 | 6.42, 8.27, 10.02, 9.56 | 1.43 | True |
| 2 | 21.05 | 6.43, 8.29, 10.04, 9.57 | 1.43 | True |
| 3 | 20.61 | 6.41, 8.26, 10.00, 9.54 | 1.43 | True |

Median measured wall time **20.61 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.43 | 5,721.59 | 0.09 | 93,456.24 | zero cached tokens reported |
| 32768 | 5.53 | 5,928.06 | 0.09 | 364,032.26 | zero cached tokens reported |
| 65536 | 11.12 | 5,892.51 | 0.09 | 704,248.96 | zero cached tokens reported |
| 131072 | 22.69 | 5,776.43 | 0.09 | 1,406,608.50 | zero cached tokens reported |
| 262144 | 48.12 | 5,447.12 | 0.09 | 2,899,053.35 | zero cached tokens reported |
