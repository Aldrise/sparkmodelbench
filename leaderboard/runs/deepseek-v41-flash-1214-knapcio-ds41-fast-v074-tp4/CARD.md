# deepseek-v4.1-flash-1214 · SparkModelBench

4x NVIDIA DGX Spark (GB10, 128 GB unified memory each, 512 GB total) · knapcio/ds41-fast v0.7.4 + feat/completions-api (2a63ed6) + dgx-spark-networking v0.7.1 (caa5f22)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `dsv41-1214-tp4-20261217` · suite `186f0d8aab79`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 9.10 | 953 |
| node-idempotency | True | True | 22.90 | 2612 |
| go-worker-pool | True | True | 63.40 | 4646 |
| go-transfer-ledger | True | True | 101.30 | 7383 |
| statement-redact | False | False | 88.40 | 8423 |
| stock-transfer | True | True | 3.60 | 390 |
| payment-recovery | False | True | 6.20 | 688 |
| ticket-routing | True | True | 2.30 | 194 |
| evidence-revisions | True | True | 2.30 | 258 |
| multilingual-evidence | True | True | 2.90 | 308 |
| long-context-retrieval | True | True | 2.00 | 99 |
| security-boundary | True | True | 7.20 | 581 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29626 | 3.66 | 0 | 19.67 |
| Long 32K doc | 31,430 | 0.55384 | 1.74 | 0 | 5.34 |
| Overall | 54,957 | 0.87167 | 2.39 | 0 | 25.01 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 84.53 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 10.28 |
| 32768 | 19,115 | 6/6 | 15.09 |
| 65536 | 38,155 | 6/6 | 22.57 |
| 131072 | 72,325 | 6/6 | 36.59 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 118.45 | 46.55 | 5746 | 5/5 |
| prose | 74.99 | 26.94 | 2050 | 5/5 |
| structured | 165.09 | 4.36 | 685 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 88.02 | 94.75 | 0.22 |
| 2 | 127.67 | 68.35 | 0.28 |
| 4 | 189.12 | 52.05 | 0.41 |
| 8 | 272.00 | 35.83 | 0.35 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 15.30 | 1.19, 1.39, 1.61, 1.83 | 1.22 | True |
| 1 | 14.78 | 1.17, 1.36, 1.58, 1.80 | 1.22 | True |
| 2 | 14.53 | 1.17, 1.36, 1.57, 1.79 | 1.22 | True |
| 3 | 14.89 | 1.17, 1.37, 1.58, 1.79 | 1.22 | True |

Median measured wall time **14.78 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.69 | 11,912.92 | 0.01 | 1,775,850.86 | zero cached tokens reported |
| 32768 | 2.17 | 15,100.27 | 0.01 | 3,810,232.56 | zero cached tokens reported |
| 65536 | 4.22 | 15,529.73 | 0.01 | 4,337,834.26 | zero cached tokens reported |
| 131072 | 8.41 | 15,579.08 | 0.02 | 5,653,554.17 | zero cached tokens reported |
| 262144 | 17.12 | 15,312.72 | 0.04 | 6,743,080.56 | zero cached tokens reported |
