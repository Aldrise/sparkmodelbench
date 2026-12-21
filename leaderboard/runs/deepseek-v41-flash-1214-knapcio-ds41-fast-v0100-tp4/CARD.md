# deepseek-v4.1-flash-1214 · SparkModelBench

4x NVIDIA DGX Spark (GB10, 128 GB unified LPDDR5X each, 512 GB total) · knapcio/ds41-fast v0.10.0 (CUDA 13.5.79, libcublasLt 13.11.0.59)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `033f3dcb7e21`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 10.30 | 1058 |
| node-idempotency | True | True | 22.60 | 2553 |
| go-worker-pool | True | True | 85.90 | 6908 |
| go-transfer-ledger | True | True | 85.40 | 6310 |
| statement-redact | False | False | 92.10 | 9768 |
| stock-transfer | True | True | 5.10 | 380 |
| payment-recovery | False | True | 6.30 | 630 |
| ticket-routing | True | True | 2.80 | 194 |
| evidence-revisions | True | True | 2.90 | 258 |
| multilingual-evidence | True | True | 3.40 | 309 |
| long-context-retrieval | True | True | 1.90 | 104 |
| security-boundary | True | True | 6.80 | 581 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29626 | 3.66 | 0 | 19.47 |
| Long 32K doc | 31,430 | 0.55445 | 1.74 | 0 | 5.19 |
| Overall | 54,957 | 0.87202 | 2.39 | 0 | 24.66 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 54.45 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 8.23 |
| 32768 | 19,115 | 6/6 | 11.43 |
| 65536 | 38,155 | 6/6 | 14.47 |
| 131072 | 72,325 | 6/6 | 20.32 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 130.17 | 37.93 | 4982 | 5/5 |
| prose | 81.07 | 22.90 | 1825 | 5/5 |
| structured | 174.90 | 4.14 | 687 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 94.66 | 102.39 | 0.22 |
| 2 | 136.60 | 74.84 | 0.27 |
| 4 | 184.79 | 54.05 | 0.40 |
| 8 | 287.38 | 39.13 | 0.35 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 16.10 | 1.13, 1.83, 2.83, 4.05 | 0.23 | True |
| 1 | 15.80 | 1.10, 1.80, 2.70, 3.80 | 0.23 | True |
| 2 | 15.27 | 1.13, 1.83, 2.72, 3.77 | 0.23 | True |
| 3 | 15.32 | 1.10, 1.80, 2.75, 3.81 | 0.23 | True |

Median measured wall time **15.32 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.67 | 12,299.52 | 0.01 | 1,695,715.17 | zero cached tokens reported |
| 32768 | 2.00 | 16,360.83 | 0.01 | 3,313,915.86 | zero cached tokens reported |
| 65536 | 3.88 | 16,907.85 | 0.02 | 3,862,784.39 | zero cached tokens reported |
| 131072 | 7.71 | 17,009.66 | 0.02 | 5,642,844.84 | zero cached tokens reported |
| 262144 | 15.64 | 16,756.66 | 0.05 | 5,660,634.85 | zero cached tokens reported |
