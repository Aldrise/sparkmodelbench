# qwen4-35b-a3b-nvfp4 · SparkModelBench

1x NVIDIA DGX Spark (GB10, sm_121, 128 GB unified LPDDR5X) · Tortoise (qwen4-engine v0.1.19 @ ple-nf4+trim050, native Rust + CUDA 13.0 sm_121)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `4a665f4ebeec`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 11.10 | 1039 |
| node-idempotency | True | True | 22.20 | 2474 |
| go-worker-pool | True | True | 53.60 | 2857 |
| go-transfer-ledger | True | True | 54.00 | 3037 |
| statement-redact | False | True | 35.40 | 2790 |
| stock-transfer | True | True | 6.50 | 542 |
| payment-recovery | True | True | 6.60 | 624 |
| ticket-routing | True | True | 3.30 | 255 |
| evidence-revisions | True | True | 3.50 | 327 |
| multilingual-evidence | True | True | 3.50 | 319 |
| long-context-retrieval | True | True | 4.10 | 91 |
| security-boundary | False | True | 4.10 | 355 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32894 | 3.78 | 0 | 23.84 |
| Long 32K doc | 31,466 | 0.61782 | 1.85 | 0 | 27.35 |
| Overall | 55,671 | 0.92700 | 2.53 | 0 | 51.19 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 289.94 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 21.47 |
| 32768 | 38,153 | 6/6 | 40.96 |
| 65536 | 76,233 | 6/6 | 78.77 |
| 131072 | 144,573 | 6/6 | 148.74 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 133.92 | 41.68 | 6141 | 5/5 |
| prose | 84.64 | 15.08 | 1259 | 5/5 |
| structured | 198.30 | 5.98 | 1098 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 108.53 | 115.66 | 0.14 |
| 2 | 100.71 | 53.31 | 0.18 |
| 4 | 144.55 | 40.72 | 0.31 |
| 8 | 225.73 | 33.05 | 0.44 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 29.03 | 5.34, 5.20, 12.11, 7.19 | 0.48 | True |
| 1 | 29.69 | 5.34, 5.24, 12.19, 7.25 | 0.49 | True |
| 2 | 28.52 | 5.34, 5.21, 12.05, 7.17 | 0.49 | True |
| 3 | 28.61 | 5.33, 5.19, 12.08, 7.17 | 0.50 | True |

Median measured wall time **28.61 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.39 | 5,914.16 | 0.02 | 437,069.84 | zero cached tokens reported |
| 32768 | 5.34 | 6,131.25 | 0.02 | 1,367,783.95 | zero cached tokens reported |
| 65536 | 10.66 | 6,148.82 | 0.03 | 2,225,179.95 | zero cached tokens reported |
| 131072 | 21.43 | 6,115.76 | 0.04 | 3,378,492.63 | zero cached tokens reported |
| 262144 | 42.91 | 6,108.72 | 0.06 | 4,491,612.84 | zero cached tokens reported |
