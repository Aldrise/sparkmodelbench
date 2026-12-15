# DeepSeek-V4.1-Flash-1214 · SparkModelBench

4x NVIDIA DGX Spark (GB10, 128 GB unified memory each, 512 GB total) · MiaAI-Lab/DeepSeek-V4.1-Flash-1214-4x-DGX-Sparks v1.1 @ 40a4ec1 (dsgb10 + dsfront, ./start-switchless.sh, OEA=off, VISION=0, 10-line per-rank RDMA port-name config override for ring cabling)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `dsv41-1214-tp4-20261215` · suite `e33ab41416b5`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 8.30 | 915 |
| node-idempotency | True | True | 15.50 | 2095 |
| go-worker-pool | True | True | 60.90 | 4200 |
| go-transfer-ledger | True | True | 49.20 | 3254 |
| statement-redact | False | False | 78.00 | 8552 |
| stock-transfer | True | True | 3.50 | 386 |
| payment-recovery | False | True | 6.50 | 760 |
| ticket-routing | True | True | 2.90 | 273 |
| evidence-revisions | True | True | 2.20 | 258 |
| multilingual-evidence | True | True | 2.60 | 308 |
| long-context-retrieval | True | True | 3.80 | 126 |
| security-boundary | True | True | 6.30 | 567 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

Unsupported: chat-only portable mode; prompt logprobs require /v1/completions.

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 84.36 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 9.68 |
| 32768 | 19,115 | 6/6 | 12.45 |
| 65536 | 38,155 | 6/6 | 21.99 |
| 131072 | 72,325 | 6/6 | 40.24 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 126.85 | 38.53 | 4757 | 5/5 |
| prose | 81.60 | 19.52 | 1549 | 5/5 |
| structured | 165.27 | 4.37 | 691 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 96.41 | 104.50 | 0.19 |
| 2 | 128.79 | 72.23 | 0.29 |
| 4 | 166.82 | 45.79 | 0.49 |
| 8 | 213.65 | 30.90 | 0.88 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 18.24 | 1.76, 2.42, 3.08, 4.78 | 6.06 | True |
| 1 | 17.63 | 1.66, 2.32, 2.98, 3.64 | 5.02 | True |
| 2 | 17.32 | 1.66, 2.32, 2.98, 3.64 | 5.02 | True |
| 3 | 17.68 | 1.66, 2.32, 2.98, 3.65 | 5.02 | True |

Median measured wall time **17.63 s**.

## RigMark · prefill

Skipped on this chat-only endpoint. Exact-depth prefill requires RigMark's token-ID completion path.
