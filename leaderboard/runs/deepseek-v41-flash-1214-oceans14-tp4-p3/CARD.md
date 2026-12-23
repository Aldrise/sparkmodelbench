# deepseek-v4.1-flash · SparkModelBench

4x NVIDIA DGX Spark (GB10, 128 GB unified memory each, 512 GB total); rank-0 CPU cores held at 2808 MHz · private Ocean's 14 build on christopherowen/spark-ds41f 1221 (image spark-ds41f:1221, vLLM f07ca06331e1, plus our mounted overlay, checkout 48ac49f3b8aa1e0285ce6d6154821b2fdb4f2189)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `f69e4fda7cc9`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 9.60 | 1130 |
| node-idempotency | True | True | 19.30 | 2444 |
| go-worker-pool | True | True | 103.10 | 8450 |
| go-transfer-ledger | True | True | 113.30 | 7709 |
| statement-redact | False | False | 223.60 | 28493 |
| stock-transfer | True | True | 3.50 | 399 |
| payment-recovery | True | True | 6.20 | 685 |
| ticket-routing | True | True | 2.40 | 238 |
| evidence-revisions | True | True | 2.30 | 279 |
| multilingual-evidence | True | True | 2.50 | 309 |
| long-context-retrieval | True | True | 2.00 | 127 |
| security-boundary | True | True | 6.80 | 636 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29924 | 3.67 | 0 | 15.64 |
| Long 32K doc | 31,430 | 0.55642 | 1.74 | 0 | 6.89 |
| Overall | 54,957 | 0.87442 | 2.40 | 0 | 22.53 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 45.60 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 6.49 |
| 32768 | 19,115 | 6/6 | 8.39 |
| 65536 | 38,155 | 6/6 | 12.54 |
| 131072 | 72,325 | 6/6 | 18.18 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 133.92 | 41.60 | 5598 | 5/5 |
| prose | 85.04 | 19.47 | 1627 | 5/5 |
| structured | 173.88 | 2.90 | 460 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 109.44 | 121.34 | 0.24 |
| 2 | 153.70 | 85.38 | 0.28 |
| 4 | 232.07 | 64.88 | 0.36 |
| 8 | 335.09 | 48.16 | 0.46 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 15.18 | 1.68, 2.66, 2.47, 2.98 | 0.78 | True |
| 1 | 14.71 | 1.11, 1.43, 1.84, 2.30 | 0.20 | True |
| 2 | 14.32 | 1.10, 1.43, 1.85, 2.34 | 0.21 | True |
| 3 | 13.97 | 1.10, 1.43, 1.85, 2.32 | 0.20 | True |

Median measured wall time **14.32 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.62 | 13,203.32 | 0.19 | 43,952.74 | zero cached tokens reported |
| 32768 | 2.09 | 15,673.25 | 0.20 | 167,071.16 | zero cached tokens reported |
| 65536 | 4.08 | 16,051.72 | 0.20 | 321,319.48 | zero cached tokens reported |
| 131072 | 8.23 | 15,916.77 | 0.22 | 600,556.24 | zero cached tokens reported |
| 262144 | 16.23 | 16,155.39 | 0.24 | 1,071,112.20 | zero cached tokens reported |
