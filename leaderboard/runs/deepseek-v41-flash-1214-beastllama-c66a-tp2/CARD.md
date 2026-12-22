# BeastLlama-dsv41-1214 · SparkModelBench

2x NVIDIA DGX Spark GB10, 128 GB unified LPDDR5x per system, stock GPU clocks, clock cap reset on both · Private BeastLlama TensorFold Zig Wave10 c66a, source 4fc093e7d55f, runtime manifest dda9858eafa438af02a8a65a9eda7c461c44ef5fd753f4f0ee7c725b51de2c7c

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `a0ecc1c19817`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 27.40 | 1573 |
| node-idempotency | True | True | 58.30 | 3634 |
| go-worker-pool | True | True | 184.80 | 9906 |
| go-transfer-ledger | True | True | 166.40 | 8740 |
| statement-redact | True | False | 304.60 | 21475 |
| stock-transfer | True | True | 11.50 | 528 |
| payment-recovery | True | True | 11.80 | 680 |
| ticket-routing | True | True | 5.00 | 185 |
| evidence-revisions | True | True | 4.70 | 258 |
| multilingual-evidence | True | True | 6.40 | 337 |
| long-context-retrieval | True | True | 5.10 | 89 |
| security-boundary | True | True | 9.00 | 447 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.30222 | 3.68 | 0 | 77.03 |
| Long 32K doc | 31,430 | 0.55842 | 1.75 | 0 | 74.44 |
| Overall | 54,957 | 0.87684 | 2.40 | 0 | 151.47 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 117.77 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 13.89 |
| 32768 | 19,115 | 6/6 | 19.62 |
| 65536 | 38,155 | 6/6 | 32.43 |
| 131072 | 72,325 | 6/6 | 51.83 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 72.72 | 77.12 | 5575 | 5/5 |
| prose | 48.66 | 39.91 | 1923 | 5/5 |
| structured | 127.31 | 5.89 | 702 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 53.72 | 58.54 | 0.39 |
| 2 | 74.54 | 44.66 | 0.56 |
| 4 | 102.23 | 30.21 | 1.53 |
| 8 | 138.24 | 20.45 | 1.97 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 34.37 | 3.89, 7.79, 12.01, 16.89 | 0.45 | True |
| 1 | 34.14 | 3.84, 7.69, 11.90, 16.73 | 0.29 | True |
| 2 | 33.93 | 3.83, 7.75, 12.00, 17.04 | 0.49 | True |
| 3 | 33.67 | 3.81, 7.68, 12.26, 16.79 | 0.42 | True |

Median measured wall time **33.93 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.38 | 3,444.10 | 0.00 | 4,253,374.87 | zero cached tokens reported |
| 32768 | 8.14 | 4,024.63 | 0.00 | 10,438,993.31 | zero cached tokens reported |
| 65536 | 15.56 | 4,212.55 | 0.01 | 12,213,194.19 | zero cached tokens reported |
| 131072 | 30.23 | 4,335.38 | 0.01 | 15,384,037.56 | zero cached tokens reported |
| 262144 | 61.45 | 4,266.04 | 0.02 | 12,791,880.15 | zero cached tokens reported |
