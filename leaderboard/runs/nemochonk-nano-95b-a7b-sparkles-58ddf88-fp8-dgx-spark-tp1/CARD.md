# nemochonk-nano · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles 58ddf88f388d64062aaecf4e75d5f5174563febf (M5)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `0f001237747d`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 19.00 | 1204 |
| node-idempotency | True | True | 28.60 | 1915 |
| go-worker-pool | True | True | 305.40 | 16362 |
| go-transfer-ledger | True | True | 140.20 | 7443 |
| statement-redact | False | True | 117.00 | 6535 |
| stock-transfer | True | True | 3.50 | 190 |
| payment-recovery | False | True | 8.50 | 502 |
| ticket-routing | True | True | 2.60 | 165 |
| evidence-revisions | True | True | 3.30 | 206 |
| multilingual-evidence | True | True | 3.50 | 204 |
| long-context-retrieval | True | True | 3.60 | 97 |
| security-boundary | True | True | 9.70 | 562 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,665 | 1.44077 | 4.22 | 0 | 12.20 |
| Long 32K doc | 29,672 | 0.64841 | 1.91 | 0 | 8.40 |
| Overall | 52,337 | 0.99154 | 2.70 | 0 | 20.60 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 64.31 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 8.39 |
| 32768 | 19,100 | 6/6 | 11.42 |
| 65536 | 38,140 | 6/6 | 17.41 |
| 131072 | 72,310 | 6/6 | 27.09 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 66.17 | 70.00 | 4570 | 5/5 |
| prose | 55.89 | 26.70 | 1484 | 5/5 |
| structured | 97.40 | 9.83 | 943 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 59.36 | 61.50 | 0.17 |
| 2 | 87.83 | 45.60 | 0.19 |
| 4 | 141.83 | 37.61 | 0.20 |
| 8 | 229.61 | 30.82 | 0.26 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 28.50 | 2.85, 4.32, 7.00, 12.53 | 0.35 | True |
| 1 | 28.79 | 2.82, 4.29, 6.95, 12.43 | 0.35 | True |
| 2 | 28.51 | 2.83, 4.30, 6.95, 12.45 | 0.35 | True |
| 3 | 28.48 | 2.82, 4.28, 6.94, 12.42 | 0.35 | True |

Median measured wall time **28.51 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.20 | 6,826.68 | 0.14 | 59,007.84 | zero cached tokens reported |
| 32768 | 4.50 | 7,277.27 | 0.14 | 233,500.08 | zero cached tokens reported |
| 65536 | 8.95 | 7,324.69 | 0.15 | 436,726.15 | zero cached tokens reported |
| 131072 | 18.80 | 6,973.53 | 0.16 | 802,350.64 | zero cached tokens reported |
| 262144 | 42.82 | 6,121.65 | 0.20 | 1,345,266.44 | zero cached tokens reported |
