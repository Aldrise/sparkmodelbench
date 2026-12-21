# DeepSeek-V4.1-Flash · SparkModelBench

2x NVIDIA DGX Spark (GB10, 128 GB unified LPDDR5X each, 256 GB total) · NVIDIA/hyperflare-inference (Flare main native Rust runtime / Helios, ABI 6, RoCE Proxy ABI 15) serving local TP=2 gb10-tp2-cluster core (CUDA 13.0 sm_121a prepared CUDA graphs)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `a0ecc1c19817`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 18.50 | 1207 |
| node-idempotency | True | True | 27.90 | 2250 |
| go-worker-pool | True | True | 95.80 | 4803 |
| go-transfer-ledger | True | True | 76.00 | 3996 |
| statement-redact | False | True | 161.60 | 9492 |
| stock-transfer | True | True | 6.80 | 420 |
| payment-recovery | False | True | 13.40 | 822 |
| ticket-routing | True | True | 3.90 | 188 |
| evidence-revisions | True | True | 4.40 | 296 |
| multilingual-evidence | True | True | 5.50 | 394 |
| long-context-retrieval | True | True | 3.60 | 76 |
| security-boundary | True | True | 12.20 | 554 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29197 | 3.64 | 0 | 26.88 |
| Long 32K doc | 31,430 | 0.55561 | 1.74 | 0 | 13.44 |
| Overall | 54,957 | 0.87084 | 2.39 | 0 | 40.31 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 157.92 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 15.91 |
| 32768 | 19,115 | 6/6 | 26.23 |
| 65536 | 38,155 | 6/6 | 44.80 |
| 131072 | 72,325 | 6/6 | 70.98 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 73.70 | 64.42 | 4654 | 5/5 |
| prose | 44.47 | 36.40 | 1606 | 5/5 |
| structured | 100.32 | 6.82 | 679 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 53.72 | 57.16 | 0.30 |
| 2 | 84.99 | 47.59 | 0.49 |
| 4 | 114.90 | 32.83 | 0.75 |
| 8 | 157.99 | 22.54 | 0.72 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 27.85 | 7.45, 8.24, 8.73, 9.53 | 1.00 | True |
| 1 | 26.22 | 6.10, 6.91, 9.55, 6.89 | 0.97 | True |
| 2 | 27.32 | 5.94, 6.75, 7.73, 8.57 | 0.97 | True |
| 3 | 26.45 | 5.89, 6.70, 7.66, 7.72 | 0.96 | True |

Median measured wall time **26.45 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.29 | 6,360.10 | 0.01 | 656,989.33 | zero cached tokens reported |
| 32768 | 4.58 | 7,151.83 | 0.02 | 1,793,639.50 | zero cached tokens reported |
| 65536 | 8.81 | 7,437.49 | 0.02 | 2,756,161.16 | zero cached tokens reported |
| 131072 | 17.58 | 7,455.56 | 0.04 | 3,762,868.54 | zero cached tokens reported |
| 262144 | 35.19 | 7,449.04 | 0.06 | 4,442,516.27 | zero cached tokens reported |
