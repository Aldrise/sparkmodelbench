# glm-5.3-flash-exlr8 · SparkModelBench

2x NVIDIA DGX Spark (GB10, 128 GB unified each) · Kindling Tessera v0.8.2 (6671fd614)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `cf798224b366`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 13.90 | 504 |
| node-idempotency | True | True | 18.90 | 923 |
| go-worker-pool | True | True | 100.80 | 2150 |
| go-transfer-ledger | True | True | 80.70 | 2283 |
| statement-redact | False | True | 32.40 | 1114 |
| stock-transfer | True | True | 3.90 | 135 |
| payment-recovery | True | True | 7.80 | 277 |
| ticket-routing | True | True | 2.90 | 87 |
| evidence-revisions | True | True | 3.20 | 93 |
| multilingual-evidence | True | True | 3.70 | 136 |
| long-context-retrieval | True | True | 6.40 | 40 |
| security-boundary | True | True | 7.60 | 282 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,380 | 1.51591 | 4.55 | 0 | 72.92 |
| Long 32K doc | 28,868 | 0.69238 | 2.00 | 0 | 75.37 |
| Overall | 51,248 | 1.05201 | 2.86 | 0 | 148.29 |

## Enntity · long-context 2-hop needles

Overall: **23/24** (95.83%) in 175.90 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 13,281 | 6/6 | 16.12 |
| 32768 | 26,436 | 6/6 | 31.26 |
| 65536 | 52,880 | 5/6 | 45.22 |
| 131072 | 100,064 | 6/6 | 83.30 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 69.87 | 30.28 | 2005 | 5/5 |
| prose | 38.09 | 26.50 | 994 | 5/5 |
| structured | 98.02 | 7.23 | 686 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 53.40 | 58.17 | 0.41 |
| 2 | 62.14 | 43.95 | 3.16 |
| 4 | 104.66 | 30.46 | 0.93 |
| 8 | 148.36 | 22.02 | 1.94 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 64.70 | 10.34, 19.46, 42.08, 30.33 | 3.22 | True |
| 1 | 45.66 | 8.74, 14.45, 27.23, 19.84 | 1.66 | True |
| 2 | 45.61 | 8.72, 13.80, 27.22, 19.99 | 1.69 | True |
| 3 | 44.47 | 8.70, 26.94, 12.06, 18.55 | 1.68 | True |

Median measured wall time **45.61 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 3.06 | 2,678.65 | 0.12 | 65,497.75 | zero cached tokens reported |
| 32768 | 11.41 | 2,871.92 | 0.13 | 251,475.41 | zero cached tokens reported |
| 65536 | 23.29 | 2,814.01 | 0.13 | 495,925.05 | zero cached tokens reported |
| 131072 | 48.35 | 2,710.94 | 0.14 | 927,188.48 | zero cached tokens reported |
| 262144 | 107.14 | 2,446.85 | 0.17 | 1,569,480.20 | zero cached tokens reported |
