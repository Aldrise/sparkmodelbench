# deepseek-v4.1-flash-1214 · SparkModelBench

4x NVIDIA DGX Spark (GB10 sm_121a, 128 GiB unified LPDDR5X each, all 4 headless) · ALDRISE Engine DSV41 V2.1 (v2_w73_sq5_vis)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `832dc9537d4f`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 8.00 | 867 |
| node-idempotency | True | True | 17.20 | 2356 |
| go-worker-pool | True | True | 153.70 | 11591 |
| go-transfer-ledger | True | True | 91.20 | 7728 |
| statement-redact | False | False | 150.50 | 17095 |
| stock-transfer | True | True | 4.20 | 385 |
| payment-recovery | True | True | 9.50 | 879 |
| ticket-routing | True | True | 2.50 | 212 |
| evidence-revisions | True | True | 2.60 | 307 |
| multilingual-evidence | True | True | 2.80 | 315 |
| long-context-retrieval | True | True | 2.10 | 126 |
| security-boundary | True | True | 6.10 | 544 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.30643 | 3.69 | 0 | 16.08 |
| Long 32K doc | 31,430 | 0.56342 | 1.76 | 0 | 4.07 |
| Overall | 54,957 | 0.88150 | 2.41 | 0 | 20.15 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 112.67 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 13.71 |
| 32768 | 19,115 | 6/6 | 15.59 |
| 65536 | 38,155 | 6/6 | 35.10 |
| 131072 | 72,325 | 6/6 | 48.27 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 146.18 | 41.70 | 6058 | 5/5 |
| prose | 94.51 | 17.07 | 1618 | 5/5 |
| structured | 211.08 | 3.47 | 712 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 103.20 | 114.78 | 0.26 |
| 2 | 140.37 | 77.30 | 0.31 |
| 4 | 208.10 | 56.19 | 0.35 |
| 8 | 299.87 | 40.66 | 0.44 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 14.44 | 1.03, 1.34, 1.44, 1.72 | 1.30 | True |
| 1 | 13.37 | 1.07, 1.39, 1.60, 1.59 | 1.32 | True |
| 2 | 12.73 | 1.21, 1.20, 1.18, 1.33 | 1.16 | True |
| 3 | 13.04 | 1.12, 1.10, 1.11, 1.13 | 1.03 | True |

Median measured wall time **13.04 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.53 | 15,525.03 | 0.00 | 1,878,037.60 | zero cached tokens reported |
| 32768 | 1.70 | 19,250.99 | 0.01 | 5,902,017.29 | zero cached tokens reported |
| 65536 | 3.27 | 20,022.74 | 0.01 | 7,954,363.39 | zero cached tokens reported |
| 131072 | 6.45 | 20,327.04 | 0.02 | 7,732,861.36 | zero cached tokens reported |
| 262144 | 13.25 | 19,789.86 | 0.02 | 12,179,714.72 | zero cached tokens reported |
