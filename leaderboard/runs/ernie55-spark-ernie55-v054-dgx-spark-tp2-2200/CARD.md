# ERNIE-5.5-Flash-Preview · SparkModelBench

2x NVIDIA DGX Spark (GB10, SM121, 2x 123.18 GiB UMA, dual 200GbE ConnectX-7 RoCEv2) · spark-ernie55 v0.5.4 (lastingchild/spark-ernie55 @ 219b862a64848eac2a61bfde8b41903ab3402015, overlay 8f3312602 + 76 zero-spill SM121 CUDA ops + GLP v1-v4 dual-serving, ENABLE_FLASHINDEXER=0)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `736e3fdae0b8`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 12.10 | 798 |
| node-idempotency | True | True | 31.30 | 1851 |
| go-worker-pool | True | True | 106.90 | 4832 |
| go-transfer-ledger | True | True | 128.50 | 4472 |
| statement-redact | True | True | 74.30 | 3295 |
| stock-transfer | True | True | 5.60 | 277 |
| payment-recovery | True | True | 7.70 | 478 |
| ticket-routing | True | True | 3.50 | 175 |
| evidence-revisions | True | True | 4.00 | 239 |
| multilingual-evidence | True | True | 4.80 | 285 |
| long-context-retrieval | True | True | 7.90 | 302 |
| security-boundary | True | True | 10.70 | 545 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,218 | 1.36893 | 3.93 | 0 | 19.83 |
| Long 32K doc | 29,060 | 0.61749 | 1.85 | 0 | 11.97 |
| Overall | 51,278 | 0.94308 | 2.57 | 0 | 31.80 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 101.22 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,590 | 6/6 | 11.31 |
| 32768 | 19,110 | 6/6 | 17.54 |
| 65536 | 38,150 | 6/6 | 26.42 |
| 131072 | 72,320 | 6/6 | 45.95 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 90.87 | 42.14 | 3715 | 5/5 |
| prose | 46.43 | 28.49 | 1328 | 5/5 |
| structured | 114.98 | 6.46 | 721 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 67.61 | 72.73 | 0.27 |
| 2 | 98.54 | 52.36 | 0.30 |
| 4 | 147.23 | 47.22 | 0.51 |
| 8 | 219.64 | 33.91 | 0.47 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 30.79 | 3.46, 7.45, 11.56, 15.02 | 0.73 | True |
| 1 | 31.22 | 3.47, 7.42, 11.50, 14.93 | 0.70 | True |
| 2 | 30.54 | 3.45, 7.42, 11.48, 14.91 | 0.73 | True |
| 3 | 30.65 | 3.45, 7.41, 11.47, 14.90 | 0.69 | True |

Median measured wall time **30.65 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.84 | 4,447.78 | 0.27 | 30,786.58 | zero cached tokens reported |
| 32768 | 7.17 | 4,572.67 | 0.28 | 119,165.46 | zero cached tokens reported |
| 65536 | 14.96 | 4,379.83 | 0.29 | 224,089.94 | zero cached tokens reported |
| 131072 | 32.97 | 3,975.43 | 0.36 | 358,795.66 | zero cached tokens reported |
| 262144 | 78.68 | 3,331.96 | 0.48 | 542,000.58 | zero cached tokens reported |
