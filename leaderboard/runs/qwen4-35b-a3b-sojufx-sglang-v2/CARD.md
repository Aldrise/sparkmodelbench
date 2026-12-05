# qwen4-35b-a3b-nvfp4 · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · SGLang 0.5.24.dev1+gcd1dc28 (sojufx recipe @ 9263652f, ReplaySSM verify)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `qwen4-35b-a3b-sparkqwen` · suite `093ce78e703b`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 18.50 | 1095 |
| node-idempotency | True | True | 34.70 | 2936 |
| go-worker-pool | False | True | 62.80 | 2216 |
| go-transfer-ledger | True | True | 59.40 | 2844 |
| statement-redact | False | False | 146.00 | 8375 |
| stock-transfer | True | True | 8.40 | 495 |
| payment-recovery | True | True | 12.80 | 721 |
| ticket-routing | True | True | 3.70 | 218 |
| evidence-revisions | True | True | 5.50 | 271 |
| multilingual-evidence | True | True | 5.90 | 320 |
| long-context-retrieval | True | True | 5.70 | 98 |
| security-boundary | False | True | 24.80 | 1240 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32012 | 3.74 | 0 | 12.26 |
| Long 32K doc | — | — | — | — | skipped (SGLang 32K prompt logprobs (~32 GiB unchunked logits) exceeds 22.7 GiB MemAvailable on unified-memory host) |
| Overall | 24,205 | 1.32012 | 3.74 | 0 | 12.26 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 207.28 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 12.09 |
| 32768 | 38,153 | 6/6 | 39.40 |
| 65536 | 76,233 | 6/6 | 77.04 |
| 131072 | 144,573 | 6/6 | 78.75 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 104.43 | 48.36 | 5033 | 4/5 |
| prose | 53.90 | 33.81 | 1787 | 5/5 |
| structured | 167.22 | 4.99 | 798 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 84.11 | 89.51 | 0.21 |
| 2 | 127.81 | 73.98 | 0.30 |
| 4 | 216.15 | 59.91 | 0.29 |
| 8 | 209.00 | 57.05 | 2.16 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 30.22 | 7.97, 10.90, 13.84, 14.78 | 9.82 | True |
| 1 | 29.75 | 7.77, 10.70, 13.63, 14.46 | 9.76 | True |
| 2 | 31.15 | 7.76, 10.70, 13.63, 14.46 | 9.78 | True |
| 3 | 30.52 | 7.79, 10.71, 13.65, 14.48 | 9.77 | True |

Median measured wall time **30.52 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.98 | 4,142.37 | 2.03 | 4,032.21 | zero cached tokens reported |
| 32768 | 7.76 | 4,221.94 | 7.80 | 4,201.28 | zero cached tokens reported |
| 65536 | 15.77 | 4,155.76 | 15.79 | 4,151.63 | zero cached tokens reported |
| 131072 | 32.79 | 3,997.70 | 32.79 | 3,997.70 | zero cached tokens reported |

Outside the declared context limit including output reserve: 262144.
