# glm-5.3-flash-exlr8 · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB unified LPDDR5X) · Kindling Tessera v0.8.0-dev

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `cf798224b366`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 17.80 | 544 |
| node-idempotency | True | True | 33.00 | 1067 |
| go-worker-pool | True | True | 131.40 | 2822 |
| go-transfer-ledger | True | True | 68.30 | 1651 |
| statement-redact | False | True | 57.00 | 1743 |
| stock-transfer | True | True | 6.40 | 135 |
| payment-recovery | True | True | 9.50 | 294 |
| ticket-routing | True | True | 3.70 | 94 |
| evidence-revisions | True | True | 5.60 | 130 |
| multilingual-evidence | True | True | 4.20 | 136 |
| long-context-retrieval | True | True | 9.90 | 40 |
| security-boundary | True | True | 12.90 | 338 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,380 | 1.53198 | 4.63 | 0 | 89.67 |
| Long 32K doc | 28,868 | 0.69851 | 2.01 | 0 | 91.58 |
| Overall | 51,248 | 1.06249 | 2.89 | 0 | 181.25 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 249.59 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 13,281 | 6/6 | 23.21 |
| 32768 | 26,436 | 6/6 | 36.36 |
| 65536 | 52,880 | 6/6 | 69.69 |
| 131072 | 100,064 | 6/6 | 120.33 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 52.01 | 38.67 | 2003 | 5/5 |
| prose | 28.17 | 37.45 | 1030 | 5/5 |
| structured | 72.94 | 6.50 | 436 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 37.19 | 40.26 | 0.56 |
| 2 | 53.49 | 31.03 | 1.09 |
| 4 | 65.46 | 21.07 | 2.90 |
| 8 | 107.10 | 15.78 | 2.06 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 93.71 | 14.80, 66.45, 46.31, 27.64 | 3.04 | True |
| 1 | 67.69 | 12.97, 45.43, 33.01, 18.21 | 2.11 | True |
| 2 | 65.96 | 12.94, 43.86, 31.66, 17.55 | 2.11 | True |
| 3 | 64.82 | 12.97, 31.80, 42.18, 17.51 | 1.44 | True |

Median measured wall time **65.96 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 4.42 | 1,854.31 | 0.17 | 47,265.99 | zero cached tokens reported |
| 32768 | 17.01 | 1,926.22 | 0.16 | 205,033.23 | zero cached tokens reported |
| 65536 | 34.28 | 1,911.63 | 0.16 | 398,877.67 | zero cached tokens reported |
| 131072 | 70.63 | 1,855.67 | 0.18 | 725,907.30 | zero cached tokens reported |
| 262144 | 149.75 | 1,750.58 | 0.19 | 1,349,157.50 | zero cached tokens reported |
