# ERNIE-5.5-Flash-Preview · SparkModelBench

2x NVIDIA DGX Spark (GB10, SM121, 2x 123.18 GiB UMA, dual 200GbE ConnectX-7 RoCEv2) · spark-ernie55 v0.5.1 (lastingchild/spark-ernie55 @ 2e4b98f, overlay 8f3312602 + 53 zero-spill SM121 CUDA ops, ENABLE_FLASHINDEXER=0)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `b1bb59a4f9a0`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 12.10 | 752 |
| node-idempotency | True | True | 34.60 | 2136 |
| go-worker-pool | True | True | 209.00 | 5400 |
| go-transfer-ledger | True | True | 125.40 | 4681 |
| statement-redact | False | True | 45.80 | 1896 |
| stock-transfer | True | True | 5.50 | 279 |
| payment-recovery | True | True | 6.60 | 413 |
| ticket-routing | True | True | 3.30 | 169 |
| evidence-revisions | True | True | 4.00 | 239 |
| multilingual-evidence | True | True | 4.70 | 285 |
| long-context-retrieval | True | True | 4.80 | 115 |
| security-boundary | True | True | 10.60 | 545 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,218 | 1.36893 | 3.93 | 0 | 20.28 |
| Long 32K doc | 29,060 | 0.61890 | 1.86 | 0 | 11.72 |
| Overall | 51,278 | 0.94388 | 2.57 | 0 | 32.00 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 103.87 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,590 | 6/6 | 11.72 |
| 32768 | 19,110 | 6/6 | 17.84 |
| 65536 | 38,150 | 6/6 | 27.14 |
| 131072 | 72,320 | 6/6 | 47.17 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 91.48 | 41.84 | 3712 | 5/5 |
| prose | 46.80 | 28.34 | 1328 | 5/5 |
| structured | 115.50 | 6.42 | 721 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 68.22 | 73.76 | 0.27 |
| 2 | 98.15 | 52.24 | 0.30 |
| 4 | 138.43 | 44.26 | 0.51 |
| 8 | 236.53 | 35.32 | 0.44 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 31.80 | 3.55, 7.60, 11.71, 15.24 | 0.72 | True |
| 1 | 31.09 | 3.54, 7.57, 11.64, 15.11 | 0.71 | True |
| 2 | 31.31 | 3.56, 7.56, 11.68, 15.11 | 0.72 | True |
| 3 | 31.89 | 3.54, 7.57, 11.66, 15.14 | 0.71 | True |

Median measured wall time **31.31 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.85 | 4,438.29 | 0.28 | 29,400.37 | zero cached tokens reported |
| 32768 | 7.34 | 4,463.83 | 0.28 | 117,466.98 | zero cached tokens reported |
| 65536 | 15.36 | 4,267.51 | 0.29 | 223,162.05 | zero cached tokens reported |
| 131072 | 33.86 | 3,871.36 | 0.36 | 367,611.84 | zero cached tokens reported |
| 262144 | 80.54 | 3,254.75 | 0.50 | 526,476.03 | zero cached tokens reported |
