# mistralai/NemoChonk-Nano-95B-A7B-Preview · SparkModelBench

1x NVIDIA DGX Spark (GB10, SM121, 123.18 GiB UMA) · spark-m5nano v1.0.0 (vLLM V1 8f3312602-m5nano, Wave 6F)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `8efa24774315`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 22.80 | 1075 |
| node-idempotency | True | True | 52.70 | 2688 |
| go-worker-pool | False | False | 319.30 | 8023 |
| go-transfer-ledger | True | True | 192.00 | 8678 |
| statement-redact | False | True | 153.00 | 7140 |
| stock-transfer | True | True | 6.10 | 293 |
| payment-recovery | True | True | 8.60 | 457 |
| ticket-routing | True | True | 5.60 | 275 |
| evidence-revisions | True | True | 4.30 | 227 |
| multilingual-evidence | True | True | 4.70 | 246 |
| long-context-retrieval | True | True | 5.30 | 112 |
| security-boundary | True | True | 8.10 | 401 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,711 | 1.45540 | 4.29 | 0 | 12.52 |
| Long 32K doc | 29,673 | 0.64882 | 1.91 | 0 | 8.94 |
| Overall | 52,384 | 0.99851 | 2.71 | 0 | 21.46 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 111.59 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 13.87 |
| 32768 | 19,100 | 6/6 | 20.06 |
| 65536 | 38,140 | 6/6 | 29.37 |
| 131072 | 72,310 | 6/6 | 48.29 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 57.46 | 82.37 | 4720 | 5/5 |
| prose | 63.40 | 34.81 | 2297 | 5/5 |
| structured | 69.11 | 13.86 | 946 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 46.13 | 48.11 | 0.24 |
| 2 | 72.49 | 38.76 | 0.34 |
| 4 | 117.48 | 31.67 | 0.44 |
| 8 | 190.16 | 26.20 | 0.69 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 29.75 | 3.63, 6.26, 8.90, 11.54 | 1.96 | True |
| 1 | 29.77 | 3.52, 6.11, 8.75, 11.38 | 1.96 | True |
| 2 | 28.90 | 3.52, 6.12, 8.74, 11.39 | 1.95 | True |
| 3 | 29.30 | 3.54, 6.16, 8.77, 11.43 | 1.96 | True |

Median measured wall time **29.30 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.77 | 4,618.85 | 1.25 | 6,553.02 | zero cached tokens reported |
| 32768 | 7.67 | 4,270.58 | 1.16 | 28,200.60 | zero cached tokens reported |
| 65536 | 16.09 | 4,073.80 | 1.04 | 62,997.82 | zero cached tokens reported |
| 131072 | 35.59 | 3,682.63 | 1.48 | 88,792.66 | zero cached tokens reported |
| 262144 | 89.61 | 2,925.26 | 1.65 | 158,519.30 | zero cached tokens reported |
