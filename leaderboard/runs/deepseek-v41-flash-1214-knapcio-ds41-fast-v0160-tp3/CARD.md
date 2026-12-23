# deepseek-v4.1-flash-1214 · SparkModelBench

3x NVIDIA DGX Spark (GB10, 128 GB unified LPDDR5X each, 384 GB total; stock clocks, uncapped) · knapcio/ds41-fast v0.16.0 TP=3 (CUDA 13.5.79, libcublasLt 13.11.0.59)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `f69e4fda7cc9`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 11.50 | 1023 |
| node-idempotency | True | True | 27.30 | 2761 |
| go-worker-pool | True | True | 99.90 | 6259 |
| go-transfer-ledger | True | True | 65.40 | 4317 |
| statement-redact | False | True | 84.20 | 6794 |
| stock-transfer | True | True | 6.30 | 393 |
| payment-recovery | True | True | 7.90 | 653 |
| ticket-routing | True | True | 3.40 | 194 |
| evidence-revisions | True | True | 3.50 | 262 |
| multilingual-evidence | True | True | 4.10 | 331 |
| long-context-retrieval | True | True | 2.30 | 91 |
| security-boundary | True | True | 7.40 | 523 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29592 | 3.65 | 0 | 19.35 |
| Long 32K doc | 31,430 | 0.55450 | 1.74 | 0 | 6.33 |
| Overall | 54,957 | 0.87190 | 2.39 | 0 | 25.68 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 62.75 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 10.59 |
| 32768 | 19,115 | 6/6 | 13.93 |
| 65536 | 38,155 | 6/6 | 16.77 |
| 131072 | 72,325 | 6/6 | 21.46 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 107.14 | 46.44 | 4926 | 5/5 |
| prose | 67.01 | 28.13 | 1869 | 5/5 |
| structured | 144.08 | 4.99 | 685 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 81.07 | 87.76 | 0.25 |
| 2 | 113.15 | 60.35 | 0.30 |
| 4 | 167.96 | 45.93 | 0.36 |
| 8 | 229.50 | 31.12 | 0.45 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 17.43 | 1.38, 1.76, 2.18, 2.68 | 1.68 | True |
| 1 | 17.49 | 1.42, 1.91, 2.38, 2.83 | 1.53 | True |
| 2 | 17.40 | 1.46, 1.88, 2.30, 2.75 | 1.53 | True |
| 3 | 17.47 | 1.37, 1.77, 2.19, 2.64 | 1.51 | True |

Median measured wall time **17.47 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.77 | 10,650.09 | 0.00 | 2,179,303.01 | zero cached tokens reported |
| 32768 | 2.47 | 13,286.73 | 0.01 | 6,607,783.83 | zero cached tokens reported |
| 65536 | 4.86 | 13,491.70 | 0.01 | 11,825,333.81 | zero cached tokens reported |
| 131072 | 9.51 | 13,782.46 | 0.01 | 16,353,337.49 | zero cached tokens reported |
| 262144 | 19.48 | 13,460.22 | 0.01 | 20,737,599.87 | zero cached tokens reported |
