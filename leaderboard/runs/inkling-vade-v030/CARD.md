# inkling-2-mini · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB unified) · Vade v0.3.0

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt-logprob fidelity, and 2-hop long-context needles.

Comparison `inkling-vade-v030` · suite `a90736ba4bec`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 11.90 | 1137 |
| node-idempotency | True | True | 22.20 | 2184 |
| go-worker-pool | False | True | 34.90 | 1722 |
| go-transfer-ledger | False | True | 62.40 | 4086 |
| statement-redact | False | True | 35.50 | 2645 |
| stock-transfer | True | True | 3.00 | 243 |
| payment-recovery | True | True | 4.20 | 412 |
| ticket-routing | True | True | 2.40 | 163 |
| evidence-revisions | True | True | 3.80 | 394 |
| multilingual-evidence | True | True | 4.00 | 410 |
| long-context-retrieval | True | True | 5.40 | 215 |
| security-boundary | True | True | 7.60 | 475 |

## Enntity · distribution fidelity (prompt-logprob NLL)

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 29,490 | 1.09181 | 2.98 | 0 | 25.67 |
| Long 32K doc | 42,107 | 0.43951 | 1.55 | 0 | 28.66 |
| Overall | 71,597 | 0.70819 | 2.03 | 0 | 54.34 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 134.00 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,584 | 6/6 | 15.59 |
| 32768 | 19,104 | 6/6 | 21.54 |
| 65536 | 38,144 | 6/6 | 35.99 |
| 131072 | 72,314 | 6/6 | 60.88 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 95.70 | 35.31 | 3359 | 5/5 |
| prose | 54.01 | 21.86 | 1174 | 5/5 |
| structured | 146.97 | 7.18 | 1014 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 63.82 | 67.15 | 0.21 |
| 2 | 94.58 | 49.71 | 0.26 |
| 4 | 144.20 | 38.40 | 0.33 |
| 8 | 197.24 | 27.16 | 0.50 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 30.21 | 4.19, 13.70, 12.70, 11.70 | 0.12 | False |
| 1 | 30.74 | 4.17, 13.60, 12.60, 11.60 | 0.09 | False |
| 2 | 29.43 | 4.01, 13.49, 12.49, 11.49 | - | False |
| 3 | 30.15 | 4.01, 13.43, 12.43, 11.43 | 0.11 | False |

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.68 | 4,879.53 | 0.02 | 497,691.37 | zero cached tokens reported |
| 32768 | 7.28 | 4,503.27 | 0.05 | 678,370.32 | zero cached tokens reported |
| 65536 | 16.02 | 4,091.55 | 0.09 | 719,914.76 | zero cached tokens reported |
| 131072 | 37.74 | 3,472.64 | 0.17 | 748,264.52 | zero cached tokens reported |
| 262144 | 98.58 | 2,659.20 | 0.34 | 765,024.32 | zero cached tokens reported |

## Reproducibility & Determinism Proof

- **Engine:** Vade v0.3.0
- **Precision & Fidelity:** Official untouched weights, pure lossless
- **Install:** `curl -fsSL https://vade.lol/install.sh | sh`
- **Launch:** `vade up inkling`
- **Exactness Proof:** `vade verify --proof` -> PASS (`repeat`, `C=8`, `cached`, `speculative`)
- **Canonical Token-ID SHA-256:** `58d5a3f2ad9f930213f8be3f93529e0e130ca7fdcd10765f62d44417f03e14a6`
