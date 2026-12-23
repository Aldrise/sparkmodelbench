# qwen4-35b-a3b · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles v3.20.0 (69f6e0f65bb0d22e2d55c1cf7d33f1bcfa973bf2, Qwen4 Sprints 36-42)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `5b1c2e838fc4`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 6.20 | 920 |
| node-idempotency | True | True | 11.20 | 2175 |
| go-worker-pool | False | True | 48.50 | 2814 |
| go-transfer-ledger | True | True | 71.00 | 4261 |
| statement-redact | False | True | 40.00 | 5693 |
| stock-transfer | True | True | 2.20 | 274 |
| payment-recovery | True | True | 4.70 | 663 |
| ticket-routing | True | True | 1.70 | 176 |
| evidence-revisions | True | True | 2.10 | 274 |
| multilingual-evidence | True | True | 2.00 | 255 |
| long-context-retrieval | True | True | 2.20 | 97 |
| security-boundary | True | True | 3.40 | 491 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32687 | 3.77 | 0 | 6.43 |
| Long 32K doc | 31,466 | 0.61962 | 1.86 | 0 | 4.29 |
| Overall | 55,671 | 0.92713 | 2.53 | 0 | 10.72 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 135.34 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 10.42 |
| 32768 | 38,153 | 6/6 | 19.01 |
| 65536 | 76,233 | 6/6 | 36.75 |
| 131072 | 144,573 | 6/6 | 69.16 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 245.67 | 10.24 | 2434 | 5/5 |
| prose | 148.66 | 11.01 | 1635 | 5/5 |
| structured | 506.79 | 1.98 | 938 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 172.68 | 185.54 | 0.11 |
| 2 | 268.96 | 149.28 | 0.12 |
| 4 | 389.88 | 111.57 | 0.15 |
| 8 | 494.43 | 66.18 | 0.20 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 11.95 | 2.78, 2.73, 3.44, 3.46 | 0.55 | True |
| 1 | 11.86 | 2.10, 2.78, 3.46, 3.49 | 0.55 | True |
| 2 | 12.01 | 2.11, 2.77, 3.47, 3.49 | 0.54 | True |
| 3 | 11.79 | 2.10, 2.78, 3.47, 3.50 | 0.54 | True |

Median measured wall time **11.86 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.62 | 13,175.93 | 0.02 | 517,139.07 | zero cached tokens reported |
| 32768 | 2.46 | 13,290.78 | 0.02 | 1,573,191.22 | zero cached tokens reported |
| 65536 | 4.98 | 13,153.87 | 0.03 | 2,175,035.68 | zero cached tokens reported |
| 131072 | 10.06 | 13,031.96 | 0.04 | 2,966,100.93 | zero cached tokens reported |
| 262144 | 20.57 | 12,743.30 | 0.06 | 4,266,458.34 | zero cached tokens reported |
