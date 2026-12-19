# nemochonk-nano · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles 58ddf88f388d64062aaecf4e75d5f5174563febf (M5 R5 NVFP4)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `0f001237747d`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 14.30 | 1116 |
| node-idempotency | True | True | 26.90 | 2201 |
| go-worker-pool | True | True | 190.90 | 12097 |
| go-transfer-ledger | True | True | 183.30 | 11230 |
| statement-redact | False | True | 59.90 | 3913 |
| stock-transfer | True | True | 2.90 | 208 |
| payment-recovery | False | True | 8.30 | 590 |
| ticket-routing | True | True | 1.90 | 134 |
| evidence-revisions | True | True | 2.60 | 193 |
| multilingual-evidence | True | True | 2.50 | 182 |
| long-context-retrieval | True | True | 3.30 | 99 |
| security-boundary | True | True | 6.10 | 421 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,665 | 1.44773 | 4.25 | 0 | 11.94 |
| Long 32K doc | 29,672 | 0.65453 | 1.92 | 0 | 8.33 |
| Overall | 52,337 | 0.99803 | 2.71 | 0 | 20.27 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 57.40 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 6.85 |
| 32768 | 19,100 | 6/6 | 9.81 |
| 65536 | 38,140 | 6/6 | 15.63 |
| 131072 | 72,310 | 6/6 | 25.11 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 78.32 | 55.37 | 4307 | 5/5 |
| prose | 64.93 | 24.22 | 1564 | 5/5 |
| structured | 115.51 | 8.25 | 937 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 64.93 | 68.40 | 0.16 |
| 2 | 101.68 | 54.33 | 0.17 |
| 4 | 165.79 | 44.29 | 0.19 |
| 8 | 248.92 | 33.63 | 0.25 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 26.60 | 2.77, 4.20, 6.76, 11.77 | 0.34 | True |
| 1 | 26.86 | 2.76, 4.17, 6.72, 11.71 | 0.34 | True |
| 2 | 26.71 | 2.76, 4.17, 6.72, 11.74 | 0.34 | True |
| 3 | 26.88 | 2.76, 4.16, 6.72, 11.73 | 0.33 | True |

Median measured wall time **26.86 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.12 | 7,312.99 | 0.09 | 95,467.84 | zero cached tokens reported |
| 32768 | 4.28 | 7,659.00 | 0.09 | 365,066.46 | zero cached tokens reported |
| 65536 | 8.60 | 7,617.87 | 0.10 | 669,636.65 | zero cached tokens reported |
| 131072 | 18.09 | 7,244.25 | 0.11 | 1,170,912.99 | zero cached tokens reported |
| 262144 | 41.15 | 6,369.84 | 0.15 | 1,797,908.17 | zero cached tokens reported |
