# deepseek-v4.1-flash-1214 · SparkModelBench

4x NVIDIA DGX Spark (GB10, 128 GB unified LPDDR5X each, 512 GB total) · knapcio/ds41-fast v0.11.1 (CUDA 13.5.79, libcublasLt 13.11.0.59)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `033f3dcb7e21`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 10.30 | 1058 |
| node-idempotency | True | True | 22.30 | 2553 |
| go-worker-pool | True | True | 85.60 | 6908 |
| go-transfer-ledger | True | True | 75.70 | 6314 |
| statement-redact | False | False | 93.70 | 9768 |
| stock-transfer | True | True | 5.10 | 380 |
| payment-recovery | False | True | 6.30 | 630 |
| ticket-routing | True | True | 2.80 | 194 |
| evidence-revisions | True | True | 3.00 | 258 |
| multilingual-evidence | True | True | 3.40 | 309 |
| long-context-retrieval | True | True | 1.90 | 104 |
| security-boundary | True | True | 6.80 | 581 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29626 | 3.66 | 0 | 19.34 |
| Long 32K doc | 31,430 | 0.55445 | 1.74 | 0 | 5.14 |
| Overall | 54,957 | 0.87202 | 2.39 | 0 | 24.48 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 53.24 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 8.15 |
| 32768 | 19,115 | 6/6 | 11.22 |
| 65536 | 38,155 | 6/6 | 14.28 |
| 131072 | 72,325 | 6/6 | 19.59 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 130.39 | 37.97 | 4982 | 5/5 |
| prose | 81.15 | 22.69 | 1825 | 5/5 |
| structured | 176.91 | 4.08 | 687 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 95.98 | 104.10 | 0.21 |
| 2 | 133.46 | 76.33 | 0.27 |
| 4 | 202.54 | 55.43 | 0.40 |
| 8 | 290.21 | 39.43 | 0.35 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 13.96 | 1.11, 1.22, 1.35, 1.50 | 1.20 | True |
| 1 | 13.93 | 1.10, 1.19, 1.32, 1.46 | 1.19 | True |
| 2 | 14.75 | 1.10, 1.20, 1.32, 1.46 | 1.19 | True |
| 3 | 14.13 | 1.10, 1.20, 1.33, 1.46 | 1.19 | True |

Median measured wall time **14.13 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.66 | 12,404.64 | 0.00 | 1,903,788.05 | zero cached tokens reported |
| 32768 | 1.98 | 16,558.41 | 0.01 | 3,229,328.87 | zero cached tokens reported |
| 65536 | 3.81 | 17,214.70 | 0.01 | 4,568,242.02 | zero cached tokens reported |
| 131072 | 7.58 | 17,291.68 | 0.03 | 4,997,216.82 | zero cached tokens reported |
| 262144 | 15.38 | 17,041.39 | 0.04 | 6,867,262.20 | zero cached tokens reported |
