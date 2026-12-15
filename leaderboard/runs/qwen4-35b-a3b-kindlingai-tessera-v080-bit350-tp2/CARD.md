# qwen4-35b-a3b · SparkModelBench

2x NVIDIA DGX Spark (GB10, 128 GB unified each) · Kindling Tessera v0.8.0 (cebe80fc7 + #3314 3f07dd74d + #3279)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `cf798224b366`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 12.80 | 1305 |
| node-idempotency | True | True | 13.30 | 2192 |
| go-worker-pool | False | True | 51.30 | 3952 |
| go-transfer-ledger | True | True | 81.10 | 7239 |
| statement-redact | False | False | 107.90 | 15447 |
| stock-transfer | True | True | 2.80 | 338 |
| payment-recovery | True | True | 5.70 | 762 |
| ticket-routing | True | True | 2.30 | 256 |
| evidence-revisions | True | True | 2.00 | 289 |
| multilingual-evidence | True | True | 5.50 | 908 |
| long-context-retrieval | True | True | 4.20 | 109 |
| security-boundary | False | True | 9.60 | 1093 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.31664 | 3.73 | 0 | 59.38 |
| Long 32K doc | 31,466 | 0.61018 | 1.84 | 0 | 68.12 |
| Overall | 55,671 | 0.91734 | 2.50 | 0 | 127.49 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 119.06 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 8.24 |
| 32768 | 38,153 | 6/6 | 18.34 |
| 65536 | 76,233 | 6/6 | 32.75 |
| 131072 | 144,573 | 6/6 | 59.73 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 219.19 | 15.04 | 3139 | 4/5 |
| prose | 118.71 | 13.50 | 1609 | 5/5 |
| structured | 370.00 | 2.27 | 797 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 186.09 | 198.84 | 0.07 |
| 2 | 285.40 | 157.80 | 0.16 |
| 4 | 341.65 | 113.19 | 0.27 |
| 8 | 498.43 | 80.99 | 0.71 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 21.24 | 4.77, 7.18, 14.09, 9.59 | 1.40 | True |
| 1 | 19.05 | 4.41, 6.78, 12.55, 9.01 | 0.80 | True |
| 2 | 19.35 | 4.44, 6.77, 12.53, 8.97 | 0.79 | True |
| 3 | 18.90 | 4.41, 6.74, 12.50, 8.97 | 0.81 | True |

Median measured wall time **19.05 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.50 | 5,446.64 | 0.03 | 240,220.52 | zero cached tokens reported |
| 32768 | 5.87 | 5,583.86 | 0.04 | 827,328.50 | zero cached tokens reported |
| 65536 | 11.89 | 5,513.37 | 0.04 | 1,555,898.48 | zero cached tokens reported |
| 131072 | 24.53 | 5,342.52 | 0.05 | 2,786,335.33 | zero cached tokens reported |
| 262144 | 52.97 | 4,948.88 | 0.06 | 4,347,834.74 | zero cached tokens reported |
