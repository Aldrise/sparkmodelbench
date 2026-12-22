# mistralai/NemoChonk-Nano-95B-A7B-Preview · SparkModelBench

1x NVIDIA DGX Spark (GB10, SM121, 123.18 GiB UMA) · spark-m5nano v1.0.0 (vLLM V1 8f3312602-m5nano, Wave 6E/6F)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `8efa24774315`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 38.50 | 1477 |
| node-idempotency | True | True | 39.50 | 1713 |
| go-worker-pool | False | False | 319.40 | 6429 |
| go-transfer-ledger | True | True | 268.80 | 9310 |
| statement-redact | False | True | 231.90 | 9183 |
| stock-transfer | True | True | 5.40 | 208 |
| payment-recovery | True | True | 12.50 | 510 |
| ticket-routing | True | True | 6.60 | 256 |
| evidence-revisions | True | True | 5.00 | 223 |
| multilingual-evidence | True | True | 6.50 | 256 |
| long-context-retrieval | True | True | 6.00 | 108 |
| security-boundary | True | True | 13.70 | 602 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,711 | 1.45202 | 4.27 | 0 | 16.38 |
| Long 32K doc | 29,673 | 0.64711 | 1.91 | 0 | 10.68 |
| Overall | 52,384 | 0.99608 | 2.71 | 0 | 27.06 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 127.66 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 16.27 |
| 32768 | 19,100 | 6/6 | 23.66 |
| 65536 | 38,140 | 6/6 | 33.56 |
| 131072 | 72,310 | 6/6 | 54.17 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 47.69 | 103.13 | 5033 | 5/5 |
| prose | 39.48 | 37.47 | 1394 | 5/5 |
| structured | 56.84 | 16.83 | 943 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 39.89 | 41.44 | 0.26 |
| 2 | 63.57 | 32.97 | 0.33 |
| 4 | 103.83 | 27.90 | 0.45 |
| 8 | 171.14 | 23.83 | 0.63 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 33.71 | 4.07, 7.17, 10.30, 13.45 | 2.25 | True |
| 1 | 33.77 | 4.05, 7.16, 10.29, 13.44 | 2.23 | True |
| 2 | 33.01 | 4.04, 7.15, 10.27, 13.41 | 2.23 | True |
| 3 | 33.20 | 4.04, 7.14, 10.27, 13.41 | 2.23 | True |

Median measured wall time **33.20 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.06 | 3,985.62 | 1.47 | 5,584.19 | zero cached tokens reported |
| 32768 | 8.55 | 3,830.26 | 1.35 | 24,313.62 | zero cached tokens reported |
| 65536 | 17.92 | 3,657.87 | 1.18 | 55,597.83 | zero cached tokens reported |
| 131072 | 39.27 | 3,337.51 | 1.65 | 79,498.62 | zero cached tokens reported |
| 262144 | 96.74 | 2,709.89 | 1.77 | 148,407.31 | zero cached tokens reported |
