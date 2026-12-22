# DeepSeek-V4.1-Flash-1214 · SparkModelBench

4x NVIDIA DGX Spark (GB10, 128 GB unified memory each, 512 GB total) · Bonelli Systems DeepSeek-V4.1-1214-Flash-Pico-4x-DGX-Spark Wave 5 Pure-FP8 Exact-MoE + /tokenize, /v1/completions, LoopGuard <think> pivot & C4 anti-starvation interleave (1a0bea0, CUDA 13.0 sm_121a)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `13805ee71e38`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 11.10 | 1377 |
| node-idempotency | True | True | 22.40 | 2883 |
| go-worker-pool | True | True | 88.20 | 7822 |
| go-transfer-ledger | True | True | 72.30 | 5241 |
| statement-redact | True | True | 107.80 | 11737 |
| stock-transfer | True | True | 3.90 | 388 |
| payment-recovery | False | True | 6.70 | 704 |
| ticket-routing | True | True | 2.70 | 264 |
| evidence-revisions | True | True | 2.40 | 288 |
| multilingual-evidence | True | True | 2.80 | 309 |
| long-context-retrieval | True | True | 1.20 | 126 |
| security-boundary | True | True | 6.70 | 573 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29299 | 3.64 | 0 | 13.99 |
| Long 32K doc | 31,430 | 0.55394 | 1.74 | 0 | 6.60 |
| Overall | 54,957 | 0.87032 | 2.39 | 0 | 20.59 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 25.01 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 4.63 |
| 32768 | 19,115 | 6/6 | 5.44 |
| 65536 | 38,155 | 6/6 | 6.71 |
| 131072 | 72,325 | 6/6 | 8.23 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 131.02 | 42.10 | 5519 | 5/5 |
| prose | 84.41 | 20.45 | 1721 | 5/5 |
| structured | 169.76 | 4.25 | 686 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 91.97 | 96.38 | 0.20 |
| 2 | 132.78 | 70.61 | 0.23 |
| 4 | 181.60 | 49.59 | 0.26 |
| 8 | 246.31 | 34.16 | 0.33 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 16.23 | 1.27, 1.61, 1.98, 2.40 | 1.37 | True |
| 1 | 16.39 | 1.27, 1.60, 1.98, 2.39 | 1.37 | True |
| 2 | 16.39 | 1.27, 1.60, 1.97, 2.39 | 1.37 | True |
| 3 | 16.36 | 1.27, 1.61, 1.98, 2.41 | 1.37 | True |

Median measured wall time **16.39 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.69 | 11,964.33 | 0.13 | 61,291.67 | zero cached tokens reported |
| 32768 | 2.50 | 13,118.72 | 0.13 | 259,993.33 | zero cached tokens reported |
| 65536 | 4.92 | 13,308.93 | 0.13 | 495,108.30 | zero cached tokens reported |
| 131072 | 9.85 | 13,307.41 | 0.14 | 945,746.84 | zero cached tokens reported |
| 262144 | 19.89 | 13,179.72 | 0.15 | 1,706,433.36 | zero cached tokens reported |
