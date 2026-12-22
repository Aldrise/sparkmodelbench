# deepseek-v4.1-flash · SparkModelBench

4x NVIDIA DGX Spark (GB10, 128 GB unified memory each, 512 GB total); rank-0 CPU cores held at 2808 MHz · private Ocean's 14 build on christopherowen/spark-ds41f 1221 (image spark-ds41f:1221, vLLM f07ca06331e1, plus our mounted overlay, checkout b5622e7c18df0773a1ce1d99577a206ad388df45)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `8efa24774315`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 9.70 | 1130 |
| node-idempotency | True | True | 22.80 | 2798 |
| go-worker-pool | True | True | 83.30 | 5762 |
| go-transfer-ledger | True | True | 113.80 | 7448 |
| statement-redact | False | True | 177.60 | 17170 |
| stock-transfer | True | True | 4.10 | 399 |
| payment-recovery | True | True | 7.60 | 685 |
| ticket-routing | True | True | 2.90 | 238 |
| evidence-revisions | True | True | 2.50 | 279 |
| multilingual-evidence | True | True | 2.70 | 309 |
| long-context-retrieval | True | True | 2.00 | 127 |
| security-boundary | False | True | 7.10 | 617 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29924 | 3.67 | 0 | 15.25 |
| Long 32K doc | 31,430 | 0.55642 | 1.74 | 0 | 6.39 |
| Overall | 54,957 | 0.87442 | 2.40 | 0 | 21.64 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 48.07 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 7.70 |
| 32768 | 19,115 | 6/6 | 8.64 |
| 65536 | 38,155 | 6/6 | 13.08 |
| 131072 | 72,325 | 6/6 | 18.65 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 138.12 | 40.37 | 5598 | 5/5 |
| prose | 87.79 | 19.04 | 1627 | 5/5 |
| structured | 177.67 | 2.95 | 460 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 102.94 | 121.54 | 0.39 |
| 2 | 147.38 | 87.38 | 0.47 |
| 4 | 221.38 | 64.12 | 0.36 |
| 8 | 315.72 | 45.21 | 0.47 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 14.94 | 1.77, 2.13, 2.56, 3.12 | 0.22 | True |
| 1 | 14.63 | 1.20, 1.63, 2.08, 2.58 | 0.25 | True |
| 2 | 14.22 | 1.20, 1.55, 1.97, 2.44 | 0.20 | True |
| 3 | 14.10 | 1.18, 1.52, 1.93, 2.40 | 0.83 | True |

Median measured wall time **14.22 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.69 | 11,921.15 | 0.21 | 38,713.82 | zero cached tokens reported |
| 32768 | 2.18 | 15,040.10 | 0.22 | 149,961.10 | zero cached tokens reported |
| 65536 | 4.24 | 15,457.80 | 0.23 | 291,557.48 | zero cached tokens reported |
| 131072 | 8.19 | 15,998.29 | 0.24 | 545,737.67 | zero cached tokens reported |
| 262144 | 16.35 | 16,029.70 | 0.27 | 980,406.38 | zero cached tokens reported |
