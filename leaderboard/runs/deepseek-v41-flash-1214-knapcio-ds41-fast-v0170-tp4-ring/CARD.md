# deepseek-v4.1-flash-1214 · SparkModelBench

4x NVIDIA DGX Spark (GB10, 128 GB unified LPDDR5X each, 512 GB total; stock clocks, uncapped) · knapcio/ds41-fast v0.17.0 TP=4 Switchless Ring (CUDA 13.5.79, sparknet v0.8.0)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `b1bb59a4f9a0`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 11.30 | 1273 |
| node-idempotency | True | True | 18.40 | 2474 |
| go-worker-pool | True | True | 78.00 | 6835 |
| go-transfer-ledger | True | True | 72.00 | 5569 |
| statement-redact | False | False | 138.80 | 16916 |
| stock-transfer | True | True | 5.20 | 386 |
| payment-recovery | True | True | 8.00 | 726 |
| ticket-routing | True | True | 3.50 | 199 |
| evidence-revisions | True | True | 3.90 | 258 |
| multilingual-evidence | True | True | 3.60 | 308 |
| long-context-retrieval | True | True | 1.90 | 98 |
| security-boundary | True | True | 7.10 | 631 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29618 | 3.66 | 0 | 28.19 |
| Long 32K doc | 31,430 | 0.55353 | 1.74 | 0 | 5.47 |
| Overall | 54,957 | 0.87145 | 2.39 | 0 | 33.66 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 63.82 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 9.19 |
| 32768 | 19,115 | 6/6 | 15.46 |
| 65536 | 38,155 | 6/6 | 18.76 |
| 131072 | 72,325 | 6/6 | 20.41 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 141.15 | 36.52 | 5155 | 5/5 |
| prose | 86.28 | 21.62 | 1959 | 5/5 |
| structured | 188.18 | 2.55 | 456 | 5/5 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 13.59 | 1.08, 1.18, 1.29, 1.46 | 1.31 | True |
| 1 | 14.01 | 1.06, 1.22, 1.47, 1.69 | 1.34 | True |
| 2 | 13.66 | 1.06, 1.13, 1.38, 1.53 | 1.33 | True |
| 3 | 13.49 | 1.06, 1.27, 1.42, 1.63 | 1.30 | True |

Median measured wall time **13.66 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.69 | 11,861.10 | 0.00 | 1,997,074.60 | zero cached tokens reported |
| 32768 | 1.98 | 16,526.45 | 0.01 | 6,763,261.09 | zero cached tokens reported |
| 65536 | 3.89 | 16,848.08 | 0.01 | 10,986,756.08 | zero cached tokens reported |
| 131072 | 7.59 | 17,271.87 | 0.02 | 7,867,939.25 | zero cached tokens reported |
| 262144 | 15.68 | 16,716.71 | 0.02 | 12,823,166.85 | zero cached tokens reported |
