# sparkseek · SparkModelBench

3x NVIDIA DGX Spark (GB10, 128 GB each, sparkgov v0.1.2 auto dynamic boost, 2 GiB display-carveout/node) · SparkSeek v0.6.4 (Enntity/atlas d15dd1d5d, image ebbf4c983fcd)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `3df93d6f120d`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 15.00 | 1158 |
| node-idempotency | True | True | 30.00 | 2423 |
| go-worker-pool | True | True | 79.30 | 4777 |
| go-transfer-ledger | True | True | 101.50 | 5965 |
| statement-redact | False | False | 305.30 | 23124 |
| stock-transfer | True | True | 5.60 | 392 |
| payment-recovery | False | True | 8.60 | 652 |
| ticket-routing | True | True | 3.70 | 233 |
| evidence-revisions | True | True | 3.30 | 262 |
| multilingual-evidence | True | True | 4.00 | 309 |
| long-context-retrieval | True | True | 3.10 | 126 |
| security-boundary | True | True | 10.00 | 609 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29535 | 3.65 | 0 | 34.82 |
| Long 32K doc | 31,430 | 0.55606 | 1.74 | 0 | 24.68 |
| Overall | 54,957 | 0.87255 | 2.39 | 0 | 59.50 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 85.36 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 9.40 |
| 32768 | 19,115 | 6/6 | 12.63 |
| 65536 | 38,155 | 6/6 | 18.36 |
| 131072 | 72,325 | 6/6 | 44.97 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 88.94 | 56.85 | 5284 | 5/5 |
| prose | 58.11 | 31.95 | 1951 | 5/5 |
| structured | 120.39 | 5.89 | 685 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 64.28 | 68.72 | 0.27 |
| 2 | 97.46 | 53.35 | 0.34 |
| 4 | 136.16 | 38.00 | 0.42 |
| 8 | 174.86 | 24.49 | 0.77 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 21.91 | 1.84, 2.83, 3.94, 5.03 | 1.18 | True |
| 1 | 22.88 | 1.80, 2.78, 3.87, 4.95 | 1.18 | True |
| 2 | 22.81 | 1.79, 2.78, 3.90, 5.02 | 1.19 | True |
| 3 | 22.12 | 1.79, 2.81, 3.94, 5.02 | 1.18 | True |

Median measured wall time **22.81 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.02 | 8,050.97 | 0.11 | 76,378.72 | zero cached tokens reported |
| 32768 | 3.08 | 10,652.54 | 0.12 | 283,092.87 | zero cached tokens reported |
| 65536 | 6.07 | 10,802.17 | 0.14 | 469,731.50 | zero cached tokens reported |
| 131072 | 12.49 | 10,492.98 | 0.17 | 778,291.07 | zero cached tokens reported |
| 262144 | 25.34 | 10,347.21 | 0.22 | 1,213,084.86 | zero cached tokens reported |
