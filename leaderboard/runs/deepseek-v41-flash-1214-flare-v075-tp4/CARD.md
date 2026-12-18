# DeepSeek-V4.1-Flash · SparkModelBench

4x NVIDIA DGX Spark (GB10, 128 GB unified LPDDR5X each, 512 GB total) · NVIDIA/hyperflare-inference (Flare v0.7.5 native Rust runtime / Helios, ABI 6, RoCE Proxy ABI 15) serving local-inference-lab/DeepSeek-V4.1-Flash-1214-FLARE@gb10 (CUDA 13.0 sm_121a prepared CUDA graphs)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `4d81e8801366`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 9.60 | 1108 |
| node-idempotency | True | True | 17.10 | 2223 |
| go-worker-pool | True | True | 201.80 | 5651 |
| go-transfer-ledger | True | True | 82.60 | 4034 |
| statement-redact | False | False | 86.30 | 8491 |
| stock-transfer | True | True | 3.90 | 413 |
| payment-recovery | True | True | 6.30 | 701 |
| ticket-routing | True | True | 2.20 | 173 |
| evidence-revisions | True | True | 2.20 | 262 |
| multilingual-evidence | True | True | 2.70 | 333 |
| long-context-retrieval | True | True | 2.10 | 83 |
| security-boundary | True | True | 9.30 | 745 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29464 | 3.65 | 0 | 17.67 |
| Long 32K doc | 31,430 | 0.55492 | 1.74 | 0 | 9.11 |
| Overall | 54,957 | 0.87159 | 2.39 | 0 | 26.77 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 86.26 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 9.04 |
| 32768 | 19,115 | 6/6 | 13.98 |
| 65536 | 38,155 | 6/6 | 24.45 |
| 131072 | 72,325 | 6/6 | 38.79 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 124.82 | 41.97 | 5216 | 5/5 |
| prose | 76.42 | 24.66 | 1869 | 5/5 |
| structured | 166.95 | 4.36 | 695 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 91.59 | 99.11 | 0.23 |
| 2 | 130.83 | 71.54 | 0.36 |
| 4 | 184.05 | 52.34 | 0.52 |
| 8 | 266.14 | 36.73 | 0.53 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 16.68 | 1.73, 2.07, 3.99, 4.22 | 0.59 | True |
| 1 | 15.68 | 1.73, 2.11, 3.59, 4.00 | 0.58 | True |
| 2 | 16.16 | 1.73, 2.74, 3.60, 4.18 | 0.44 | True |
| 3 | 16.24 | 1.73, 2.78, 3.60, 4.16 | 0.46 | True |

Median measured wall time **16.16 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.57 | 14,318.47 | 0.01 | 596,910.52 | zero cached tokens reported |
| 32768 | 2.10 | 15,585.83 | 0.02 | 1,631,791.25 | zero cached tokens reported |
| 65536 | 4.06 | 16,138.71 | 0.03 | 2,400,146.49 | zero cached tokens reported |
| 131072 | 8.15 | 16,088.72 | 0.05 | 2,798,949.37 | zero cached tokens reported |
| 262144 | 16.49 | 15,900.45 | 0.07 | 3,487,209.50 | zero cached tokens reported |
