# NemoChonk-Nano · SparkModelBench

1x NVIDIA DGX Spark GB10 SM121, 128 GB unified memory, sparkgov auto dynamic boost · MiaAI-Lab/nemochonk-engine v1.03 771f3318552337db2d72003996c1f6b4ac14e70e

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `23cfead353c6`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 23.40 | 1085 |
| node-idempotency | True | True | 47.50 | 2286 |
| go-worker-pool | True | True | 300.60 | 17351 |
| go-transfer-ledger | True | True | 88.00 | 4545 |
| statement-redact | False | False | 305.50 | 6538 |
| stock-transfer | True | True | 4.70 | 187 |
| payment-recovery | True | True | 8.50 | 513 |
| ticket-routing | True | True | 4.40 | 313 |
| evidence-revisions | True | True | 3.30 | 228 |
| multilingual-evidence | True | True | 3.50 | 246 |
| long-context-retrieval | True | True | 4.70 | 90 |
| security-boundary | True | True | 10.10 | 649 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

Unsupported: chat-only portable mode; prompt logprobs require /v1/completions.

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 90.01 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 10.34 |
| 32768 | 19,100 | 6/6 | 15.83 |
| 65536 | 38,140 | 6/6 | 23.44 |
| 131072 | 72,310 | 6/6 | 40.40 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 72.15 | 64.62 | 4707 | 5/5 |
| prose | 73.30 | 34.79 | 2540 | 5/5 |
| structured | 85.41 | 11.29 | 943 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 62.49 | 64.83 | 0.16 |
| 2 | 104.07 | 54.61 | 0.24 |
| 4 | 161.42 | 43.33 | 0.30 |
| 8 | 223.91 | 29.81 | 0.40 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 30.10 | —, —, —, — | — | False |
| 1 | 29.54 | —, —, —, — | — | False |
| 2 | 30.65 | —, —, —, — | — | False |
| 3 | 32.96 | —, —, —, — | — | False |

## RigMark · prefill

Skipped on this chat-only endpoint. Exact-depth prefill requires RigMark's token-ID completion path.
