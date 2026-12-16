# qwen4-35b-a3b · SparkModelBench

2x NVIDIA DGX Spark (GB10, 256 GB unified total) · KindlingAI Tessera tesserax 0.8.0-dev (commit=6671fd614ba2cda055e091d5e746c5571f3eef30, PR #3279 merged)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `e0ff2cd50107`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 6.90 | 860 |
| node-idempotency | True | True | 13.20 | 2130 |
| go-worker-pool | True | True | 45.30 | 2674 |
| go-transfer-ledger | True | True | 38.70 | 3253 |
| statement-redact | False | False | 67.80 | 8486 |
| stock-transfer | True | True | 3.60 | 341 |
| payment-recovery | True | True | 7.10 | 874 |
| ticket-routing | True | True | 1.90 | 173 |
| evidence-revisions | True | True | 2.60 | 278 |
| multilingual-evidence | True | True | 2.40 | 306 |
| long-context-retrieval | True | True | 3.20 | 95 |
| security-boundary | False | True | 7.50 | 804 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.31078 | 3.71 | 0 | 38.35 |
| Long 32K doc | 31,466 | 0.60760 | 1.84 | 0 | 41.58 |
| Overall | 55,671 | 0.91333 | 2.49 | 0 | 79.93 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 92.96 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 6.79 |
| 32768 | 38,153 | 6/6 | 12.71 |
| 65536 | 76,233 | 6/6 | 25.10 |
| 131072 | 144,573 | 6/6 | 48.36 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 214.23 | 28.34 | 6069 | 4/5 |
| prose | 114.18 | 15.04 | 1767 | 5/5 |
| structured | 342.22 | 2.95 | 996 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 163.66 | 173.40 | 0.11 |
| 2 | 233.40 | 131.29 | 0.18 |
| 4 | 337.05 | 95.78 | 0.28 |
| 8 | 463.10 | 66.87 | 0.43 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 18.22 | 3.32, 4.94, 10.03, 6.35 | 0.98 | True |
| 1 | 17.46 | 3.28, 4.84, 9.23, 6.17 | 0.59 | True |
| 2 | 17.15 | 3.29, 4.82, 9.11, 6.10 | 0.59 | True |
| 3 | 16.86 | 3.28, 4.82, 9.09, 6.06 | 0.59 | True |

Median measured wall time **17.15 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.15 | 7,113.38 | 0.06 | 139,936.11 | zero cached tokens reported |
| 32768 | 4.69 | 6,986.23 | 0.07 | 453,825.27 | zero cached tokens reported |
| 65536 | 9.50 | 6,897.61 | 0.13 | 489,600.77 | zero cached tokens reported |
| 131072 | 20.39 | 6,428.13 | 0.13 | 1,025,305.66 | zero cached tokens reported |
| 262144 | 44.86 | 5,843.90 | 0.20 | 1,323,899.42 | zero cached tokens reported |
