# nemochonk-nano · SparkModelBench

1× NVIDIA DGX Spark, GB10 (SM121), 128 GB unified memory, Ubuntu 24.04, driver 580.173.02, GPU clocks at stock dynamic boost · devteapot/Sparkles v3.23.0 (cda61f2fc9f963a641bc293e1fb53ef36ec7ed29, M5 Stage 3B Zero-Flag Canonical)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `fec85e331650`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 12.20 | 1097 |
| node-idempotency | True | True | 18.00 | 1635 |
| go-worker-pool | True | True | 203.00 | 14642 |
| go-transfer-ledger | True | True | 107.20 | 7868 |
| statement-redact | True | True | 43.90 | 3556 |
| stock-transfer | True | True | 2.50 | 189 |
| payment-recovery | True | True | 7.50 | 665 |
| ticket-routing | True | True | 1.60 | 131 |
| evidence-revisions | True | True | 2.40 | 191 |
| multilingual-evidence | True | True | 2.40 | 189 |
| long-context-retrieval | True | True | 2.60 | 90 |
| security-boundary | True | True | 2.60 | 229 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,711 | 1.45577 | 4.29 | 0 | 11.95 |
| Long 32K doc | 29,673 | 0.65092 | 1.92 | 0 | 7.46 |
| Overall | 52,384 | 0.99987 | 2.72 | 0 | 19.41 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 111.98 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 9.97 |
| 32768 | 19,100 | 6/6 | 16.45 |
| 65536 | 38,140 | 6/6 | 30.24 |
| 131072 | 72,310 | 6/6 | 55.32 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 101.78 | 47.48 | 4818 | 5/5 |
| prose | 113.51 | 21.35 | 2241 | 5/5 |
| structured | 157.93 | 6.12 | 945 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 78.82 | 82.19 | 0.15 |
| 2 | 136.01 | 71.86 | 0.16 |
| 4 | 208.89 | 56.50 | 0.18 |
| 8 | 318.50 | 42.45 | 0.23 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 16.19 | 2.71, 3.80, 4.41, 4.93 | 0.55 | True |
| 1 | 16.14 | 2.71, 3.78, 4.40, 4.92 | 0.55 | True |
| 2 | 16.40 | 2.69, 3.76, 4.37, 4.88 | 0.56 | True |
| 3 | 16.59 | 2.71, 3.93, 4.55, 5.05 | 0.62 | True |

Median measured wall time **16.40 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.93 | 8,770.24 | 0.01 | 1,698,880.13 | zero cached tokens reported |
| 32768 | 3.70 | 8,866.43 | 0.01 | 3,125,226.51 | zero cached tokens reported |
| 65536 | 7.62 | 8,597.47 | 0.02 | 3,422,602.88 | zero cached tokens reported |
| 131072 | 16.09 | 8,145.19 | 0.03 | 3,831,394.33 | zero cached tokens reported |
| 262144 | 35.57 | 7,370.04 | 0.07 | 4,032,364.25 | zero cached tokens reported |
