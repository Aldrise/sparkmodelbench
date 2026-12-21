# mistralai/NemoChonk-Nano-95B-A7B-Preview · SparkModelBench

One NVIDIA DGX Spark GB10, 128 GB unified memory, Linux ARM64 · Nosia Nano 10.0.0 (bc5ebb6e32b62db1770627b8a17bbe4c8e701cc7)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `ecc51d7b4747`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 12.80 | 1029 |
| node-idempotency | True | True | 24.60 | 2093 |
| go-worker-pool | True | True | 178.70 | 11803 |
| go-transfer-ledger | True | True | 143.70 | 9251 |
| statement-redact | False | True | 75.20 | 5389 |
| stock-transfer | True | True | 3.60 | 228 |
| payment-recovery | False | True | 5.60 | 419 |
| ticket-routing | True | True | 2.30 | 138 |
| evidence-revisions | True | True | 2.80 | 213 |
| multilingual-evidence | True | True | 2.50 | 187 |
| long-context-retrieval | True | True | 3.10 | 73 |
| security-boundary | True | True | 4.50 | 359 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,711 | 1.49959 | 4.48 | 0 | 10.85 |
| Long 32K doc | 29,673 | 0.67549 | 1.97 | 0 | 7.31 |
| Overall | 52,384 | 1.03278 | 2.81 | 0 | 18.16 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 62.49 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 8.01 |
| 32768 | 19,100 | 6/6 | 10.42 |
| 65536 | 38,140 | 6/6 | 16.72 |
| 131072 | 72,310 | 6/6 | 27.34 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 90.29 | 53.92 | 4856 | 5/5 |
| prose | 84.93 | 28.41 | 2418 | 5/5 |
| structured | 117.38 | 8.18 | 945 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 77.57 | 81.48 | 0.17 |
| 2 | 105.85 | 56.25 | 0.32 |
| 4 | 145.43 | 39.34 | 0.39 |
| 8 | 206.43 | 27.22 | 0.52 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 24.43 | 2.51, 4.74, 7.04, 9.42 | 0.81 | True |
| 1 | 24.29 | 2.50, 4.74, 7.03, 9.41 | 0.81 | True |
| 2 | 24.59 | 2.51, 4.77, 7.08, 9.47 | 0.81 | True |
| 3 | 24.65 | 2.52, 4.75, 7.06, 9.45 | 0.81 | True |

Median measured wall time **24.59 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.11 | 7,354.89 | 0.00 | 4,989,037.76 | zero cached tokens reported |
| 32768 | 4.38 | 7,483.68 | 0.00 | 11,902,651.65 | zero cached tokens reported |
| 65536 | 9.31 | 7,038.40 | 0.01 | 14,483,093.92 | zero cached tokens reported |
| 131072 | 21.72 | 6,034.33 | 0.01 | 21,944,081.70 | zero cached tokens reported |
| 262144 | 57.73 | 4,541.19 | 0.01 | 20,581,298.58 | zero cached tokens reported |
