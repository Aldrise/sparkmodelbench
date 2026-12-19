# DeepSeek-V4.1-Flash-1214 · SparkModelBench

2x NVIDIA DGX Spark (GB10, 128 GB unified LPDDR5X each, 256 GB total, stock/uncapped GPU clocks) · NVIDIA/hyperflare-inference (Flare v0.7.5+ commit 95002af7, native Rust runtime / Helios, ABI 6, RoCE Proxy ABI 15) serving SM121 TP=2 CUDA 13.2 prepared CUDA graphs (116 graphs/rank, 4 scored_prefill graphs)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `b21885d10715`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 14.70 | 1089 |
| node-idempotency | True | True | 28.00 | 2081 |
| go-worker-pool | True | True | 103.20 | 4948 |
| go-transfer-ledger | True | True | 105.70 | 5745 |
| statement-redact | False | True | 122.60 | 6992 |
| stock-transfer | True | True | 6.70 | 401 |
| payment-recovery | False | True | 12.60 | 834 |
| ticket-routing | True | True | 3.30 | 187 |
| evidence-revisions | True | True | 4.10 | 294 |
| multilingual-evidence | True | True | 5.80 | 361 |
| long-context-retrieval | True | True | 4.10 | 87 |
| security-boundary | True | True | 11.20 | 498 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29884 | 3.67 | 0 | 23.91 |
| Long 32K doc | 31,430 | 0.56201 | 1.75 | 0 | 14.29 |
| Overall | 54,957 | 0.87745 | 2.40 | 0 | 38.19 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 166.85 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 17.03 |
| 32768 | 19,115 | 6/6 | 26.11 |
| 65536 | 38,155 | 6/6 | 47.07 |
| 131072 | 72,325 | 6/6 | 76.64 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 70.65 | 69.44 | 5008 | 5/5 |
| prose | 44.52 | 38.96 | 1722 | 5/5 |
| structured | 95.35 | 7.53 | 699 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 51.49 | 54.68 | 0.31 |
| 2 | 79.77 | 44.89 | 0.58 |
| 4 | 111.36 | 34.79 | 1.12 |
| 8 | 160.13 | 25.67 | 2.30 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 27.36 | 4.89, 7.65, 7.56, 8.84 | 1.32 | True |
| 1 | 25.88 | 4.54, 6.05, 6.45, 6.96 | 1.27 | True |
| 2 | 25.75 | 4.53, 7.28, 6.36, 6.78 | 1.24 | True |
| 3 | 24.94 | 4.51, 7.22, 6.29, 6.74 | 1.38 | True |

Median measured wall time **25.75 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.28 | 6,392.65 | 0.01 | 1,208,437.82 | zero cached tokens reported |
| 32768 | 4.93 | 6,642.03 | 0.01 | 2,642,154.49 | zero cached tokens reported |
| 65536 | 9.17 | 7,147.13 | 0.01 | 4,234,685.96 | zero cached tokens reported |
| 131072 | 17.96 | 7,298.18 | 0.02 | 5,435,740.06 | zero cached tokens reported |
| 262144 | 35.53 | 7,378.39 | 0.04 | 6,078,278.61 | zero cached tokens reported |
