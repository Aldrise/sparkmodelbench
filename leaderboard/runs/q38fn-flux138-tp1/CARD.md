# Qwen3.8-Flash-Next-NVFP4-QAD5500-Hybrid · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB unified memory) · Flux Engine v1.3.8 (3c4a778fa), sha256 b4625bb248b4

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `flux-v138-q38fn-qad5500-p4` · suite `736e3fdae0b8`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 54.10 | 3138 |
| node-idempotency | True | True | 54.40 | 3304 |
| go-worker-pool | True | True | 146.30 | 6825 |
| go-transfer-ledger | True | True | 193.60 | 10201 |
| statement-redact | True | True | 113.70 | 6542 |
| stock-transfer | True | True | 9.20 | 529 |
| payment-recovery | True | True | 13.20 | 694 |
| ticket-routing | True | True | 8.40 | 471 |
| evidence-revisions | True | True | 10.10 | 593 |
| multilingual-evidence | True | True | 10.30 | 573 |
| long-context-retrieval | True | True | 6.60 | 200 |
| security-boundary | True | True | 9.30 | 533 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.42482 | 4.16 | 0 | 25.72 |
| Long 32K doc | 31,466 | 0.62200 | 1.86 | 0 | 19.53 |
| Overall | 55,671 | 0.97106 | 2.64 | 0 | 45.25 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 352.07 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,131 | 6/6 | 28.93 |
| 32768 | 38,171 | 6/6 | 50.03 |
| 65536 | 76,251 | 6/6 | 94.71 |
| 131072 | 144,591 | 6/6 | 178.40 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 83.72 | 20.20 | 1711 | 5/5 |
| prose | 55.71 | 21.70 | 1199 | 5/5 |
| structured | 92.86 | 6.65 | 599 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 72.65 | 76.87 | 0.20 |
| 2 | 95.27 | 50.25 | 0.26 |
| 4 | 141.10 | 38.90 | 0.36 |
| 8 | 211.14 | 28.32 | 0.53 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 28.89 | 3.25, 9.45, 12.44, 3.80 | 1.60 | True |
| 1 | 29.45 | 3.25, 9.97, 12.95, 4.05 | 1.54 | True |
| 2 | 29.89 | 3.26, 9.96, 12.93, 4.04 | 1.54 | True |
| 3 | 29.55 | 3.25, 9.96, 12.96, 4.06 | 1.54 | True |

Median measured wall time **29.55 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.40 | 5,851.91 | 0.04 | 222,439.45 | zero cached tokens reported |
| 32768 | 5.63 | 5,823.10 | 0.05 | 711,852.62 | zero cached tokens reported |
| 65536 | 11.63 | 5,636.99 | 0.05 | 1,369,727.88 | zero cached tokens reported |
| 131072 | 24.09 | 5,440.69 | 0.06 | 2,269,645.02 | zero cached tokens reported |
| 262144 | 51.49 | 5,091.21 | 0.07 | 3,888,742.19 | zero cached tokens reported |
