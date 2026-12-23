# nemochonk-nano · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles v3.21.0 (7ad051b6424f6952e97754c52ad4311abf9dac2e, M5 Wave 22 Zero-Flag Canonical)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `33b9a7490ec0`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 8.80 | 831 |
| node-idempotency | True | True | 19.70 | 1819 |
| go-worker-pool | True | True | 151.30 | 10692 |
| go-transfer-ledger | True | True | 90.30 | 6029 |
| statement-redact | True | True | 50.80 | 4050 |
| stock-transfer | True | True | 2.50 | 204 |
| payment-recovery | True | True | 7.30 | 637 |
| ticket-routing | True | True | 1.60 | 138 |
| evidence-revisions | True | True | 2.40 | 195 |
| multilingual-evidence | True | True | 2.20 | 185 |
| long-context-retrieval | True | True | 2.70 | 92 |
| security-boundary | True | True | 5.50 | 440 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,711 | 1.45710 | 4.29 | 0 | 11.85 |
| Long 32K doc | 29,673 | 0.65245 | 1.92 | 0 | 7.46 |
| Overall | 52,384 | 1.00130 | 2.72 | 0 | 19.31 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 112.06 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 9.94 |
| 32768 | 19,100 | 6/6 | 16.64 |
| 65536 | 38,140 | 6/6 | 30.20 |
| 131072 | 72,310 | 6/6 | 55.28 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 96.72 | 52.70 | 5001 | 5/5 |
| prose | 102.41 | 19.86 | 2113 | 5/5 |
| structured | 149.12 | 6.43 | 938 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 82.45 | 86.17 | 0.14 |
| 2 | 139.92 | 73.08 | 0.16 |
| 4 | 202.61 | 53.62 | 0.18 |
| 8 | 313.13 | 41.19 | 0.23 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 17.10 | 2.69, 3.41, 4.48, 5.00 | 0.56 | True |
| 1 | 16.93 | 2.69, 3.42, 4.50, 5.02 | 0.56 | True |
| 2 | 17.07 | 2.69, 3.44, 4.52, 5.06 | 0.56 | True |
| 3 | 17.16 | 2.71, 3.44, 4.54, 5.05 | 0.57 | True |

Median measured wall time **17.07 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.93 | 8,768.59 | 0.00 | 1,878,037.60 | zero cached tokens reported |
| 32768 | 3.69 | 8,867.82 | 0.01 | 3,061,285.50 | zero cached tokens reported |
| 65536 | 7.62 | 8,599.13 | 0.02 | 3,578,464.56 | zero cached tokens reported |
| 131072 | 16.00 | 8,192.93 | 0.03 | 3,902,462.26 | zero cached tokens reported |
| 262144 | 36.81 | 7,122.06 | 0.06 | 4,291,743.75 | zero cached tokens reported |
