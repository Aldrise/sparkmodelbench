# qwen4-35b-a3b-nvfp4 · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · SGLang 0.5.24.dev1+gcd1dc28 (sojufx fast profile @ d738ac5, MXFP8 dense + Cache L3 + ReplaySSM)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `8077f15f3a45`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 17.60 | 1178 |
| node-idempotency | True | True | 36.60 | 3410 |
| go-worker-pool | False | True | 61.00 | 2892 |
| go-transfer-ledger | True | True | 89.90 | 3748 |
| statement-redact | False | False | 204.40 | 13922 |
| stock-transfer | True | True | 4.80 | 293 |
| payment-recovery | True | True | 11.40 | 717 |
| ticket-routing | True | True | 3.70 | 253 |
| evidence-revisions | True | True | 4.70 | 273 |
| multilingual-evidence | True | True | 5.00 | 300 |
| long-context-retrieval | True | True | 5.60 | 68 |
| security-boundary | True | True | 10.30 | 619 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32382 | 3.76 | 0 | 11.01 |
| Long 32K doc | — | — | — | — | skipped (SGLang 32K prompt logprobs (~32 GiB unchunked logits) exceeds 22.0 GiB MemAvailable on unified-memory host) |
| Overall | 24,205 | 1.32382 | 3.76 | 0 | 11.01 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 161.65 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 12.09 |
| 32768 | 38,153 | 6/6 | 24.74 |
| 65536 | 76,233 | 6/6 | 42.84 |
| 131072 | 144,573 | 6/6 | 81.98 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 120.65 | 32.65 | 3439 | 5/5 |
| prose | 59.02 | 22.17 | 1280 | 5/5 |
| structured | 196.71 | 5.00 | 938 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 94.62 | 101.49 | 0.19 |
| 2 | 139.76 | 77.78 | 0.22 |
| 4 | 223.99 | 66.47 | 0.29 |
| 8 | 223.01 | 60.77 | 1.87 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 30.83 | 8.17, 11.32, 14.46, 15.70 | 10.53 | True |
| 1 | 31.33 | 8.18, 11.33, 14.47, 15.60 | 10.50 | True |
| 2 | 31.60 | 8.20, 11.34, 14.48, 15.61 | 10.49 | True |
| 3 | 32.01 | 8.18, 11.33, 14.46, 15.60 | 10.49 | True |

Median measured wall time **31.60 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.09 | 3,925.14 | 2.15 | 3,806.95 | zero cached tokens reported |
| 32768 | 8.15 | 4,020.76 | 2.15 | 15,235.08 | zero cached tokens reported |
| 65536 | 16.60 | 3,947.51 | 2.21 | 29,592.17 | zero cached tokens reported |
| 131072 | 34.40 | 3,809.81 | 2.37 | 55,345.11 | zero cached tokens reported |

Outside the declared context limit including output reserve: 262144.
