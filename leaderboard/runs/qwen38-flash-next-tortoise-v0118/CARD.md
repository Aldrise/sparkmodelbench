# qwen3.8-flash-next-nvfp4 · SparkModelBench

1x NVIDIA DGX Spark (GB10, sm_121, 128 GB unified LPDDR5X) · Tortoise (einfachllm/tortoise v0.1.18 @ 7cd811e, native Rust + CUDA 13.0 sm_121)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `6ea9773506f0`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 53.40 | 3174 |
| node-idempotency | True | True | 120.30 | 6901 |
| go-worker-pool | True | True | 242.60 | 10955 |
| go-transfer-ledger | False | False | 169.30 | 8410 |
| statement-redact | False | False | 170.30 | 8410 |
| stock-transfer | True | True | 10.60 | 518 |
| payment-recovery | True | True | 14.60 | 846 |
| ticket-routing | True | True | 7.30 | 362 |
| evidence-revisions | True | True | 9.80 | 563 |
| multilingual-evidence | True | True | 11.00 | 603 |
| long-context-retrieval | True | True | 10.90 | 311 |
| security-boundary | True | True | 10.00 | 506 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.45044 | 4.26 | 0 | 40.38 |
| Long 32K doc | 31,466 | 0.61605 | 1.85 | 0 | 43.32 |
| Overall | 55,671 | 0.97883 | 2.66 | 0 | 83.69 |

## Enntity · long-context 2-hop needles

Overall: **23/24** (95.83%) in 564.46 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,131 | 6/6 | 47.08 |
| 32768 | 38,171 | 6/6 | 82.51 |
| 65536 | 76,251 | 6/6 | 154.09 |
| 131072 | 144,591 | 5/6 | 280.78 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 76.69 | 23.09 | 1774 | 5/5 |
| prose | 44.97 | 28.10 | 1271 | 5/5 |
| structured | 106.02 | 5.87 | 599 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 59.19 | 62.79 | 0.26 |
| 2 | 69.81 | 37.60 | 0.41 |
| 4 | 100.74 | 27.33 | 0.68 |
| 8 | 128.33 | 17.37 | 0.89 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 53.93 | 10.37, 20.77, 28.76, 9.44 | 1.57 | True |
| 1 | 54.59 | 10.36, 21.76, 29.75, 9.92 | 1.68 | True |
| 2 | 51.07 | 9.97, 19.38, 26.73, 8.86 | 1.04 | True |
| 3 | 51.56 | 9.87, 19.28, 26.68, 8.76 | 1.06 | True |

Median measured wall time **51.56 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.97 | 2,758.95 | 0.04 | 189,862.56 | zero cached tokens reported |
| 32768 | 10.13 | 3,235.80 | 0.06 | 544,599.38 | zero cached tokens reported |
| 65536 | 20.36 | 3,218.41 | 0.05 | 1,235,665.67 | zero cached tokens reported |
| 131072 | 39.75 | 3,297.31 | 0.06 | 2,196,504.28 | zero cached tokens reported |
| 262144 | 79.46 | 3,299.23 | 0.08 | 3,149,557.86 | zero cached tokens reported |
