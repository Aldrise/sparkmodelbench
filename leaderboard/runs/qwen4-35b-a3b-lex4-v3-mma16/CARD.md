# Qwen4-35B-A3B-LEX4-v3 · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · vLLM (vllm/vllm-openai:qwen4-arm64-cu132) + Lex4 v3 Blackwell SM121a plugin (mma_v16)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `742149be06e4`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 8.50 | 887 |
| node-idempotency | True | True | 14.70 | 1832 |
| go-worker-pool | True | True | 56.50 | 2764 |
| go-transfer-ledger | True | True | 80.40 | 3564 |
| statement-redact | False | True | 22.70 | 1622 |
| stock-transfer | True | True | 4.20 | 365 |
| payment-recovery | True | True | 8.10 | 700 |
| ticket-routing | True | True | 2.90 | 251 |
| evidence-revisions | True | True | 3.00 | 230 |
| multilingual-evidence | True | True | 3.30 | 245 |
| long-context-retrieval | True | True | 3.80 | 121 |
| security-boundary | False | True | 6.30 | 562 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.31872 | 3.74 | 0 | 10.30 |
| Long 32K doc | 31,466 | 0.61131 | 1.84 | 0 | 5.86 |
| Overall | 55,671 | 0.91888 | 2.51 | 0 | 16.16 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 122.55 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 7.23 |
| 32768 | 38,153 | 6/6 | 23.75 |
| 65536 | 76,233 | 6/6 | 46.23 |
| 131072 | 144,573 | 6/6 | 45.34 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 158.97 | 18.75 | 3078 | 5/5 |
| prose | 91.29 | 15.23 | 1404 | 5/5 |
| structured | 277.42 | 3.64 | 997 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 126.86 | 136.85 | 0.15 |
| 2 | 161.16 | 91.57 | 0.19 |
| 4 | 237.04 | 69.60 | 0.26 |
| 8 | 406.07 | 55.63 | 0.29 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 18.50 | 5.32, 6.91, 8.24, 7.81 | 1.38 | True |
| 1 | 18.40 | 5.23, 6.63, 7.95, 7.53 | 1.20 | True |
| 2 | 18.56 | 5.23, 6.63, 7.95, 7.52 | 1.20 | True |
| 3 | 18.92 | 5.23, 6.63, 7.95, 7.52 | 1.20 | True |

Median measured wall time **18.56 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.20 | 6,828.15 | 0.09 | 95,418.91 | zero cached tokens reported |
| 32768 | 4.62 | 7,087.52 | 0.09 | 367,383.09 | zero cached tokens reported |
| 65536 | 9.27 | 7,070.16 | 0.09 | 723,411.30 | zero cached tokens reported |
| 131072 | 18.98 | 6,906.91 | 0.09 | 1,422,422.87 | zero cached tokens reported |
| 262144 | 40.78 | 6,428.32 | 0.09 | 2,806,230.26 | zero cached tokens reported |
