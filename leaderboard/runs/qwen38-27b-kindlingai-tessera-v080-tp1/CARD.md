# qwen3.8-27b · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB unified LPDDR5X) · Kindling Tessera v0.8.0-dev (2e75d1299: main daa5bae94 + #3270 + #3279 + #3287)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `cf798224b366`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 51.70 | 1874 |
| node-idempotency | True | True | 90.70 | 3532 |
| go-worker-pool | True | True | 208.20 | 5737 |
| go-transfer-ledger | True | True | 266.10 | 7852 |
| statement-redact | False | False | 270.60 | 8395 |
| stock-transfer | True | True | 14.20 | 507 |
| payment-recovery | False | True | 25.30 | 838 |
| ticket-routing | True | True | 14.90 | 430 |
| evidence-revisions | True | True | 10.30 | 356 |
| multilingual-evidence | True | True | 27.60 | 970 |
| long-context-retrieval | True | True | 22.50 | 342 |
| security-boundary | False | True | 30.60 | 669 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.34420 | 3.84 | 0 | 77.33 |
| Long 32K doc | 31,466 | 0.61885 | 1.86 | 0 | 103.44 |
| Overall | 55,671 | 0.93422 | 2.55 | 0 | 180.78 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 816.21 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,131 | 6/6 | 50.31 |
| 32768 | 38,171 | 6/6 | 94.50 |
| 65536 | 76,251 | 6/6 | 200.96 |
| 131072 | 144,591 | 6/6 | 470.44 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 48.19 | 64.97 | 3094 | 5/5 |
| prose | 16.77 | 91.36 | 1496 | 5/5 |
| structured | 51.39 | 19.95 | 1009 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 27.20 | 28.23 | 0.38 |
| 2 | 49.29 | 27.24 | 0.64 |
| 4 | 95.72 | 26.48 | 0.83 |
| 8 | 150.96 | 22.49 | 1.45 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 87.52 | 16.30, 63.52, 46.44, 27.73 | 1.80 | True |
| 1 | 89.48 | 16.07, 46.41, 61.24, 26.93 | 1.76 | False |
| 2 | 88.01 | 16.06, 62.17, 45.38, 26.91 | 1.75 | True |
| 3 | 89.04 | 16.03, 46.29, 61.03, 26.89 | 1.76 | True |

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 5.20 | 1,574.99 | 0.16 | 50,536.39 | zero cached tokens reported |
| 32768 | 24.56 | 1,334.39 | 0.23 | 143,965.55 | zero cached tokens reported |
| 65536 | 60.32 | 1,086.41 | 0.31 | 209,582.41 | zero cached tokens reported |
| 131072 | 166.70 | 786.25 | 0.48 | 270,778.03 | zero cached tokens reported |
| 262144 | 516.39 | 507.65 | 0.83 | 315,603.43 | zero cached tokens reported |
