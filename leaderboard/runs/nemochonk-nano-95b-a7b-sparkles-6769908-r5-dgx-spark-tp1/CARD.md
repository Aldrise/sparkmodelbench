# nemochonk-nano · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles 6769908a80abbf0f7e3d32aed90f6f9a4c227c3e (M5 R5 NVFP4)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `3876718536db`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 12.80 | 1116 |
| node-idempotency | True | True | 21.90 | 1909 |
| go-worker-pool | True | True | 176.50 | 12133 |
| go-transfer-ledger | True | True | 114.60 | 6904 |
| statement-redact | False | True | 101.60 | 7893 |
| stock-transfer | True | True | 2.70 | 208 |
| payment-recovery | False | True | 6.60 | 538 |
| ticket-routing | True | True | 1.70 | 134 |
| evidence-revisions | True | True | 2.20 | 189 |
| multilingual-evidence | True | True | 2.30 | 182 |
| long-context-retrieval | True | True | 3.10 | 99 |
| security-boundary | True | True | 5.40 | 421 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,665 | 1.44773 | 4.25 | 0 | 11.27 |
| Long 32K doc | 29,672 | 0.65453 | 1.92 | 0 | 7.90 |
| Overall | 52,337 | 0.99803 | 2.71 | 0 | 19.17 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 55.25 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 6.37 |
| 32768 | 19,100 | 6/6 | 9.26 |
| 65536 | 38,140 | 6/6 | 15.13 |
| 131072 | 72,310 | 6/6 | 24.49 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 90.11 | 50.97 | 4460 | 5/5 |
| prose | 73.43 | 22.57 | 1647 | 5/5 |
| structured | 141.29 | 6.76 | 937 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 73.85 | 77.72 | 0.15 |
| 2 | 114.83 | 61.43 | 0.16 |
| 4 | 186.11 | 49.68 | 0.18 |
| 8 | 274.19 | 36.53 | 0.24 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 25.22 | 2.74, 4.09, 6.55, 11.36 | 0.33 | True |
| 1 | 25.23 | 2.72, 4.09, 6.55, 11.35 | 0.33 | True |
| 2 | 25.27 | 2.72, 4.05, 6.48, 11.29 | 0.33 | True |
| 3 | 25.56 | 2.74, 4.09, 6.53, 11.31 | 0.33 | True |

Median measured wall time **25.27 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.08 | 7,594.05 | 0.08 | 100,227.57 | zero cached tokens reported |
| 32768 | 4.11 | 7,967.74 | 0.09 | 369,312.61 | zero cached tokens reported |
| 65536 | 8.34 | 7,863.07 | 0.10 | 662,783.17 | zero cached tokens reported |
| 131072 | 17.67 | 7,418.73 | 0.11 | 1,166,972.35 | zero cached tokens reported |
| 262144 | 40.25 | 6,512.68 | 0.14 | 1,816,269.55 | zero cached tokens reported |
