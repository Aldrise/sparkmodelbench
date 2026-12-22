# DeepSeek-V4.1-Flash-1214 · SparkModelBench

4x NVIDIA DGX Spark (GB10, 128 GB unified memory each, 512 GB total) · Bonelli Systems DeepSeek-V4.1-1214-Flash-Pico-4x-DGX-Spark Wave 5 Speed Champion + /tokenize, /v1/completions, LoopGuard <think> pivot & C4 anti-starvation interleave (1a0bea0, CUDA 13.0 sm_121a)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `13805ee71e38`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 12.40 | 1506 |
| node-idempotency | True | True | 19.70 | 2662 |
| go-worker-pool | True | True | 100.00 | 9562 |
| go-transfer-ledger | True | True | 61.10 | 5228 |
| statement-redact | False | True | 87.80 | 10271 |
| stock-transfer | True | True | 3.80 | 396 |
| payment-recovery | False | True | 5.40 | 660 |
| ticket-routing | True | True | 2.30 | 210 |
| evidence-revisions | True | True | 2.50 | 296 |
| multilingual-evidence | True | True | 2.70 | 310 |
| long-context-retrieval | True | True | 1.70 | 128 |
| security-boundary | True | True | 5.60 | 583 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29278 | 3.64 | 0 | 21.17 |
| Long 32K doc | 31,430 | 0.56026 | 1.75 | 0 | 5.47 |
| Overall | 54,957 | 0.87385 | 2.40 | 0 | 26.65 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 66.95 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 8.11 |
| 32768 | 19,115 | 6/6 | 11.01 |
| 65536 | 38,155 | 6/6 | 19.25 |
| 131072 | 72,325 | 6/6 | 28.58 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 143.91 | 40.42 | 5790 | 5/5 |
| prose | 98.29 | 18.03 | 1804 | 5/5 |
| structured | 182.04 | 3.94 | 687 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 105.35 | 115.02 | 0.20 |
| 2 | 138.68 | 77.86 | 0.22 |
| 4 | 185.21 | 50.39 | 0.26 |
| 8 | 243.58 | 34.45 | 0.34 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 13.17 | 0.89, 0.93, 0.98, 0.99 | 0.97 | True |
| 1 | 13.43 | 0.87, 0.96, 0.97, 0.96 | 0.96 | True |
| 2 | 13.17 | 0.85, 0.93, 0.95, 0.98 | 0.95 | True |
| 3 | 13.15 | 0.86, 0.93, 0.95, 0.98 | 0.94 | True |

Median measured wall time **13.17 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.45 | 18,032.14 | 0.13 | 61,159.43 | zero cached tokens reported |
| 32768 | 1.58 | 20,672.73 | 0.12 | 265,579.54 | zero cached tokens reported |
| 65536 | 3.13 | 20,908.39 | 0.13 | 491,945.53 | zero cached tokens reported |
| 131072 | 6.38 | 20,537.81 | 0.14 | 932,730.83 | zero cached tokens reported |
| 262144 | 13.08 | 20,037.88 | 0.17 | 1,587,356.56 | zero cached tokens reported |
