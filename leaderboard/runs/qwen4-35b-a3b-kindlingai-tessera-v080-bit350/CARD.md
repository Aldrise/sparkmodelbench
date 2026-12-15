# qwen4-35b-a3b · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB unified LPDDR5X) · Kindling Tessera v0.8.0-dev

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `cf798224b366`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 11.30 | 1095 |
| node-idempotency | True | True | 37.40 | 4198 |
| go-worker-pool | True | True | 62.30 | 4009 |
| go-transfer-ledger | False | True | 137.10 | 10887 |
| statement-redact | False | False | 61.20 | 8488 |
| stock-transfer | True | True | 3.30 | 265 |
| payment-recovery | True | True | 8.10 | 828 |
| ticket-routing | True | True | 3.10 | 261 |
| evidence-revisions | True | True | 2.60 | 283 |
| multilingual-evidence | True | True | 3.80 | 346 |
| long-context-retrieval | True | True | 5.60 | 103 |
| security-boundary | False | True | 10.70 | 892 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.31415 | 3.72 | 0 | 60.16 |
| Long 32K doc | 31,466 | 0.60798 | 1.84 | 0 | 72.19 |
| Overall | 55,671 | 0.91501 | 2.50 | 0 | 132.35 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 135.51 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 9.90 |
| 32768 | 38,153 | 6/6 | 19.70 |
| 65536 | 76,233 | 6/6 | 36.45 |
| 131072 | 144,573 | 6/6 | 69.46 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 158.64 | 21.81 | 3491 | 5/5 |
| prose | 82.66 | 14.85 | 1170 | 5/5 |
| structured | 248.94 | 3.31 | 797 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 129.30 | 137.43 | 0.14 |
| 2 | 178.11 | 101.12 | 0.18 |
| 4 | 291.08 | 86.84 | 0.31 |
| 8 | 369.12 | 56.74 | 0.77 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 26.15 | 5.43, 13.74, 17.59, 6.83 | 0.68 | True |
| 1 | 23.92 | 5.21, 12.39, 15.66, 5.74 | 0.38 | True |
| 2 | 23.87 | 5.22, 12.35, 15.63, 5.74 | 0.44 | True |
| 3 | 24.14 | 5.21, 12.33, 15.57, 5.65 | 0.38 | True |

Median measured wall time **23.92 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.75 | 4,681.81 | 0.05 | 173,998.00 | zero cached tokens reported |
| 32768 | 6.86 | 4,773.98 | 0.05 | 646,656.01 | zero cached tokens reported |
| 65536 | 13.86 | 4,727.64 | 0.05 | 1,226,301.41 | zero cached tokens reported |
| 131072 | 28.42 | 4,612.62 | 0.06 | 2,227,486.70 | zero cached tokens reported |
| 262144 | 60.61 | 4,325.09 | 0.07 | 3,838,238.31 | zero cached tokens reported |
