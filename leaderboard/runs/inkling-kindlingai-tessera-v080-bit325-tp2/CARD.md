# inkling-2-mini · SparkModelBench

2x NVIDIA DGX Spark (GB10, 128 GB unified each) · Kindling Tessera v0.8.0 (cebe80fc7 + #3314 3f07dd74d + #3279)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `cf798224b366`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 12.20 | 1063 |
| node-idempotency | True | True | 19.30 | 2517 |
| go-worker-pool | True | True | 148.90 | 4042 |
| go-transfer-ledger | False | True | 59.20 | 3826 |
| statement-redact | False | True | 48.50 | 4291 |
| stock-transfer | True | True | 2.90 | 239 |
| payment-recovery | True | True | 2.80 | 369 |
| ticket-routing | True | True | 1.60 | 156 |
| evidence-revisions | True | True | 3.30 | 390 |
| multilingual-evidence | True | True | 3.10 | 406 |
| long-context-retrieval | True | True | 6.30 | 275 |
| security-boundary | True | True | 4.90 | 420 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 29,490 | 1.10020 | 3.00 | 0 | 65.83 |
| Long 32K doc | 42,107 | 0.44475 | 1.56 | 0 | 84.28 |
| Overall | 71,597 | 0.71472 | 2.04 | 0 | 150.11 |

## Enntity · long-context 2-hop needles

Overall: **21/24** (87.50%) in 143.60 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,584 | 6/6 | 13.17 |
| 32768 | 19,104 | 5/6 | 24.84 |
| 65536 | 38,144 | 6/6 | 30.47 |
| 131072 | 72,314 | 4/6 | 75.12 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 136.71 | 22.82 | 3298 | 5/5 |
| prose | 81.19 | 14.80 | 1189 | 5/5 |
| structured | 222.66 | 4.69 | 1009 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 102.06 | 108.57 | 0.15 |
| 2 | 158.13 | 87.13 | 0.28 |
| 4 | 206.91 | 65.63 | 1.11 |
| 8 | 309.68 | 47.43 | 0.94 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 33.94 | 5.01, 9.51, 13.82, 19.84 | 0.87 | True |
| 1 | 27.12 | 4.23, 8.31, 12.45, 15.48 | 0.83 | True |
| 2 | 24.49 | 4.23, 7.55, 10.58, 13.54 | 0.52 | True |
| 3 | 24.75 | 4.28, 7.60, 10.64, 13.62 | 0.52 | True |

Median measured wall time **24.75 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.91 | 4,292.07 | 0.06 | 128,316.78 | zero cached tokens reported |
| 32768 | 7.56 | 4,333.02 | 0.07 | 459,212.13 | zero cached tokens reported |
| 65536 | 15.56 | 4,212.37 | 0.08 | 812,144.49 | zero cached tokens reported |
| 131072 | 32.91 | 3,983.33 | 0.10 | 1,287,936.41 | zero cached tokens reported |
| 262144 | 73.12 | 3,585.25 | 0.15 | 1,759,202.22 | zero cached tokens reported |
