# qwen4-35b-a3b · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · SGLang 0.5.24.dev1 + Alssndr0 27-patch campaign (Alssndr0/qwen4-35b-a3b-spark @ 94f1627)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `093ce78e703b`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 21.70 | 1879 |
| node-idempotency | True | True | 14.50 | 1972 |
| go-worker-pool | True | True | 58.90 | 3200 |
| go-transfer-ledger | True | True | 87.00 | 5527 |
| statement-redact | True | True | 117.10 | 12171 |
| stock-transfer | True | True | 4.60 | 417 |
| payment-recovery | True | True | 7.70 | 694 |
| ticket-routing | True | True | 2.30 | 205 |
| evidence-revisions | True | True | 3.20 | 276 |
| multilingual-evidence | True | True | 3.40 | 318 |
| long-context-retrieval | True | True | 5.80 | 98 |
| security-boundary | False | True | 14.40 | 1266 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.31736 | 3.73 | 0 | 14.70 |
| Long 32K doc | — | — | — | — | skipped (SGLang 32K prompt logprobs (~32 GiB unchunked logits) exceeds 27.5 GiB MemAvailable on unified-memory host) |
| Overall | 24,205 | 1.31736 | 3.73 | 0 | 14.70 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 163.87 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 11.70 |
| 32768 | 38,153 | 6/6 | 24.57 |
| 65536 | 76,233 | 6/6 | 43.68 |
| 131072 | 144,573 | 6/6 | 83.92 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 176.32 | 17.46 | 3019 | 5/5 |
| prose | 92.61 | 14.86 | 1370 | 5/5 |
| structured | 263.94 | 3.23 | 797 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 119.91 | 128.28 | 0.15 |
| 2 | 178.87 | 101.02 | 0.27 |
| 4 | 249.05 | 70.54 | 0.26 |
| 8 | 375.23 | 54.01 | 0.54 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 28.60 | 8.46, 11.70, 14.93, 16.22 | 10.77 | True |
| 1 | 28.42 | 8.49, 11.73, 14.97, 15.91 | 10.48 | True |
| 2 | 28.05 | 8.39, 11.64, 14.88, 15.81 | 10.47 | True |
| 3 | 29.53 | 8.42, 11.65, 14.88, 15.82 | 10.46 | True |

Median measured wall time **28.42 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 2.15 | 3,802.52 | 2.16 | 3,797.61 | zero cached tokens reported |
| 32768 | 8.43 | 3,889.42 | 2.15 | 15,240.41 | zero cached tokens reported |
| 65536 | 17.14 | 3,823.90 | 2.24 | 29,309.62 | zero cached tokens reported |
| 131072 | 35.47 | 3,695.86 | 2.37 | 55,279.40 | zero cached tokens reported |

Outside the declared context limit including output reserve: 262144.
