# mistralai/NemoChonk-Nano-95B-A7B-Preview · SparkModelBench

One NVIDIA DGX Spark GB10, 128 GB unified memory, Linux ARM64 · Nosia Nano 8.0.0 (df3d7fe2a962fb9f679a6125fc3b4fea9b41beb8)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `ecc51d7b4747`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 12.70 | 1029 |
| node-idempotency | True | True | 24.30 | 2093 |
| go-worker-pool | True | True | 206.10 | 13079 |
| go-transfer-ledger | True | True | 144.10 | 9245 |
| statement-redact | False | True | 75.00 | 5389 |
| stock-transfer | True | True | 3.50 | 228 |
| payment-recovery | False | True | 5.50 | 419 |
| ticket-routing | True | True | 2.10 | 138 |
| evidence-revisions | True | True | 2.80 | 213 |
| multilingual-evidence | True | True | 2.50 | 187 |
| long-context-retrieval | True | True | 3.80 | 73 |
| security-boundary | True | True | 4.60 | 359 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,711 | 1.49959 | 4.48 | 0 | 10.85 |
| Long 32K doc | 29,673 | 0.67549 | 1.97 | 0 | 7.33 |
| Overall | 52,384 | 1.03278 | 2.81 | 0 | 18.19 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 79.22 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 8.72 |
| 32768 | 19,100 | 6/6 | 12.41 |
| 65536 | 38,140 | 6/6 | 21.37 |
| 131072 | 72,310 | 6/6 | 36.72 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 90.53 | 53.94 | 4856 | 5/5 |
| prose | 84.77 | 28.67 | 2418 | 5/5 |
| structured | 118.19 | 8.15 | 945 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 77.69 | 82.21 | 0.19 |
| 2 | 105.02 | 56.50 | 0.31 |
| 4 | 140.41 | 39.38 | 0.60 |
| 8 | 187.09 | 26.07 | 1.16 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 25.21 | 2.98, 5.25, 7.57, 9.97 | 0.81 | True |
| 1 | 25.38 | 3.00, 5.26, 7.58, 10.00 | 0.82 | True |
| 2 | 25.25 | 3.00, 5.27, 7.60, 10.03 | 0.82 | True |
| 3 | 25.14 | 2.99, 5.25, 7.57, 9.99 | 0.82 | True |

Median measured wall time **25.25 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.46 | 5,608.55 | 0.00 | 5,407,260.73 | zero cached tokens reported |
| 32768 | 6.28 | 5,216.59 | 0.00 | 12,805,001.95 | zero cached tokens reported |
| 65536 | 13.91 | 4,711.86 | 0.00 | 15,972,702.90 | zero cached tokens reported |
| 131072 | 32.08 | 4,085.81 | 0.01 | 24,313,114.45 | zero cached tokens reported |
| 262144 | 81.51 | 3,216.04 | 0.01 | 18,934,200.07 | zero cached tokens reported |
