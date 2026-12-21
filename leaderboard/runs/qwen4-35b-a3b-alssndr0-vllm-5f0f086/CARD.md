# qwen4-35b-a3b · SparkModelBench

1x NVIDIA DGX Spark (GB10, 128 GB) · vLLM + Alssndr0/qwen4-35b-a3b-spark-vllm @ 5f0f086 (runtime-applied engine changes, files/apply.py)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `033f3dcb7e21`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 7.30 | 875 |
| node-idempotency | True | True | 12.00 | 1747 |
| go-worker-pool | True | True | 40.20 | 2196 |
| go-transfer-ledger | False | True | 54.40 | 2917 |
| statement-redact | False | True | 27.80 | 2688 |
| stock-transfer | True | True | 3.40 | 345 |
| payment-recovery | True | True | 5.50 | 524 |
| ticket-routing | True | True | 2.50 | 231 |
| evidence-revisions | True | True | 2.50 | 249 |
| multilingual-evidence | True | True | 2.70 | 248 |
| long-context-retrieval | True | True | 3.00 | 90 |
| security-boundary | False | True | 11.30 | 1098 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32024 | 3.74 | 0 | 7.12 |
| Long 32K doc | 31,466 | 0.61012 | 1.84 | 0 | 5.70 |
| Overall | 55,671 | 0.91887 | 2.51 | 0 | 12.82 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 109.42 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 6.27 |
| 32768 | 38,153 | 6/6 | 20.97 |
| 65536 | 76,233 | 6/6 | 41.49 |
| 131072 | 144,573 | 6/6 | 40.69 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 180.75 | 17.70 | 3167 | 5/5 |
| prose | 96.23 | 14.40 | 1366 | 5/5 |
| structured | 286.16 | 3.63 | 1011 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 145.27 | 156.33 | 0.11 |
| 2 | 223.09 | 128.67 | 0.14 |
| 4 | 308.52 | 93.07 | 0.18 |
| 8 | 482.22 | 71.71 | 0.30 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 17.49 | 2.57, 6.21, 7.54, 7.67 | 0.26 | True |
| 1 | 17.42 | 2.36, 6.11, 7.44, 7.58 | 0.26 | True |
| 2 | 17.48 | 2.36, 6.09, 7.45, 7.58 | 0.26 | True |
| 3 | 17.59 | 2.35, 6.07, 7.40, 7.54 | 0.26 | True |

Median measured wall time **17.48 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.04 | 7,844.25 | 0.07 | 114,113.78 | zero cached tokens reported |
| 32768 | 4.11 | 7,967.85 | 0.13 | 251,504.36 | zero cached tokens reported |
| 65536 | 8.37 | 7,825.91 | 0.20 | 319,651.94 | zero cached tokens reported |
| 131072 | 17.29 | 7,582.27 | 0.08 | 1,727,609.43 | zero cached tokens reported |
| 262144 | 37.37 | 7,014.55 | 0.08 | 3,122,843.80 | zero cached tokens reported |
