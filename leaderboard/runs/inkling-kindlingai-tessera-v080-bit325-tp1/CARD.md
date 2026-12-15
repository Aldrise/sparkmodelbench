# inkling-2-mini · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB unified LPDDR5X) · tesserax 0.1.0 commit=2e75d1299 platform=aarch64-linux features=cuda (v0.8.0 + #3279 completions echo/prompt_logprobs)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `cf798224b366`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 14.90 | 1097 |
| node-idempotency | True | True | 24.30 | 2281 |
| go-worker-pool | True | True | 150.00 | 4592 |
| go-transfer-ledger | False | True | 62.10 | 3580 |
| statement-redact | False | True | 69.70 | 10092 |
| stock-transfer | True | True | 3.30 | 239 |
| payment-recovery | True | True | 3.60 | 382 |
| ticket-routing | True | True | 2.20 | 161 |
| evidence-revisions | True | True | 4.20 | 391 |
| multilingual-evidence | True | True | 4.20 | 406 |
| long-context-retrieval | True | True | 5.50 | 232 |
| security-boundary | True | True | 6.90 | 487 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 29,490 | 1.09859 | 3.00 | 0 | 65.56 |
| Long 32K doc | 42,107 | 0.44422 | 1.56 | 0 | 67.82 |
| Overall | 71,597 | 0.71375 | 2.04 | 0 | 133.38 |

## Enntity · long-context 2-hop needles

Overall: **21/24** (87.50%) in 180.02 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,584 | 6/6 | 15.51 |
| 32768 | 19,104 | 4/6 | 44.07 |
| 65536 | 38,144 | 6/6 | 35.95 |
| 131072 | 72,314 | 5/6 | 84.49 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 103.03 | 33.35 | 3432 | 5/5 |
| prose | 64.16 | 18.45 | 1180 | 5/5 |
| structured | 165.70 | 6.29 | 1008 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 70.58 | 74.02 | 0.19 |
| 2 | 110.55 | 62.93 | 0.48 |
| 4 | 159.20 | 48.44 | 1.05 |
| 8 | 233.79 | 34.86 | 0.99 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 34.02 | 4.84, 9.18, 13.82, 19.12 | 0.86 | True |
| 1 | 30.77 | 4.47, 8.35, 11.92, 15.80 | 0.84 | True |
| 2 | 31.14 | 4.48, 8.23, 11.72, 15.24 | 0.58 | True |
| 3 | 29.90 | 4.50, 8.25, 11.79, 15.37 | 0.59 | True |

Median measured wall time **30.77 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.04 | 4,022.65 | 0.08 | 99,260.88 | zero cached tokens reported |
| 32768 | 8.22 | 3,988.35 | 0.09 | 367,317.20 | zero cached tokens reported |
| 65536 | 17.20 | 3,810.89 | 0.10 | 661,498.71 | zero cached tokens reported |
| 131072 | 38.21 | 3,430.07 | 0.12 | 1,087,166.05 | zero cached tokens reported |
| 262144 | 90.88 | 2,884.53 | 0.16 | 1,620,423.43 | zero cached tokens reported |
