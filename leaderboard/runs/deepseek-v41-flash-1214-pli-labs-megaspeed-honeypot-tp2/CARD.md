# DeepSeek-V4.1-Flash-1214 · SparkModelBench

2x NVIDIA DGX Spark (GB10, 128 GB unified memory each), stock GPU clocks · PLI Labs megaspeed-honeypot @ 2aec2bcda17b56f932c2588fd64dc9d7be946380: MiaAI-Lab/DeepSeek-V4.1-Flash-1214-2x-DGX-Sparks v1.6.1 (1035d447) on ashhart/TensorFold @ 83b5b7f186570f74066f31454b43f499d54a8628, plus the patches in that repository

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `pli-labs-megaspeed-honeypot` · suite `736e3fdae0b8`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 10.90 | 920 |
| node-idempotency | True | True | 22.30 | 1963 |
| go-worker-pool | True | True | 146.00 | 9420 |
| go-transfer-ledger | True | True | 152.90 | 8810 |
| statement-redact | False | False | 212.60 | 17775 |
| stock-transfer | True | True | 5.40 | 438 |
| payment-recovery | True | True | 9.00 | 716 |
| ticket-routing | True | True | 3.00 | 195 |
| evidence-revisions | True | True | 3.10 | 262 |
| multilingual-evidence | True | True | 3.70 | 312 |
| long-context-retrieval | True | True | 4.40 | 127 |
| security-boundary | True | True | 7.50 | 531 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.31518 | 3.73 | 0 | 76.19 |
| Long 32K doc | 31,430 | 0.56425 | 1.76 | 0 | 75.22 |
| Overall | 54,957 | 0.88572 | 2.42 | 0 | 151.41 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 103.05 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 13.09 |
| 32768 | 19,115 | 6/6 | 17.89 |
| 65536 | 38,155 | 6/6 | 27.24 |
| 131072 | 72,325 | 6/6 | 44.83 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 98.42 | 53.22 | 5184 | 5/5 |
| prose | 64.97 | 24.73 | 1570 | 5/5 |
| structured | 130.77 | 5.89 | 728 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 70.03 | 76.29 | 0.31 |
| 2 | 102.50 | 57.09 | 0.43 |
| 4 | 145.73 | 42.42 | 0.68 |
| 8 | 179.51 | 26.08 | 1.40 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 26.11 | 3.41, 10.42, 14.46, 4.49 | 1.02 | True |
| 1 | 25.14 | 2.98, 10.12, 13.20, 4.16 | 0.50 | True |
| 2 | 24.94 | 2.97, 9.96, 13.08, 4.10 | 0.53 | True |
| 3 | 25.31 | 3.55, 10.66, 13.67, 4.76 | 0.50 | True |

Median measured wall time **25.14 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.70 | 4,833.10 | 0.16 | 52,232.24 | zero cached tokens reported |
| 32768 | 5.99 | 5,472.72 | 0.17 | 195,894.16 | zero cached tokens reported |
| 65536 | 11.45 | 5,722.83 | 0.17 | 373,814.29 | zero cached tokens reported |
| 131072 | 23.57 | 5,560.65 | 0.19 | 690,776.09 | zero cached tokens reported |
| 262144 | 48.08 | 5,452.74 | 0.23 | 1,163,615.70 | zero cached tokens reported |
