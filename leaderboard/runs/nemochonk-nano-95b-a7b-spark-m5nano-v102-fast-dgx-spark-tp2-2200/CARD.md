# mistralai/NemoChonk-Nano-95B-A7B-Preview · SparkModelBench

2x NVIDIA DGX Spark (GB10, SM121, 2x 123.18 GiB UMA, dual 200GbE ConnectX-7 RoCEv2) · spark-m5nano v1.0.2 (vLLM V1 8f3312602-m5nano, Wave 6F)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `8efa24774315`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 16.80 | 1081 |
| node-idempotency | True | True | 30.30 | 2775 |
| go-worker-pool | False | False | 120.60 | 8314 |
| go-transfer-ledger | True | True | 97.50 | 6280 |
| statement-redact | False | True | 112.20 | 8777 |
| stock-transfer | True | True | 4.20 | 267 |
| payment-recovery | True | True | 13.00 | 952 |
| ticket-routing | True | True | 3.50 | 258 |
| evidence-revisions | True | True | 2.90 | 229 |
| multilingual-evidence | True | True | 3.40 | 246 |
| long-context-retrieval | True | True | 3.10 | 108 |
| security-boundary | True | True | 4.90 | 426 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,711 | 1.45813 | 4.30 | 0 | 15.80 |
| Long 32K doc | 29,673 | 0.64816 | 1.91 | 0 | 8.72 |
| Overall | 52,384 | 0.99932 | 2.72 | 0 | 24.52 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 67.68 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 7.52 |
| 32768 | 19,100 | 6/6 | 11.50 |
| 65536 | 38,140 | 6/6 | 18.35 |
| 131072 | 72,310 | 6/6 | 30.31 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 100.25 | 61.86 | 6312 | 5/5 |
| prose | 111.90 | 21.43 | 2380 | 5/5 |
| structured | 121.39 | 7.90 | 943 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 89.01 | 93.73 | 0.15 |
| 2 | 123.45 | 66.21 | 0.22 |
| 4 | 204.39 | 56.30 | 0.36 |
| 8 | 326.05 | 46.41 | 0.48 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 16.82 | 1.98, 3.05, 4.09, 5.12 | 2.06 | True |
| 1 | 16.39 | 1.92, 2.96, 3.98, 5.00 | 2.03 | True |
| 2 | 16.40 | 1.91, 2.96, 3.98, 5.00 | 2.03 | True |
| 3 | 16.52 | 1.91, 2.95, 3.97, 4.99 | 2.03 | True |

Median measured wall time **16.40 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.01 | 8,083.39 | 0.35 | 23,291.45 | zero cached tokens reported |
| 32768 | 4.70 | 6,975.82 | 0.33 | 98,020.62 | zero cached tokens reported |
| 65536 | 10.43 | 6,284.74 | 0.43 | 152,453.98 | zero cached tokens reported |
| 131072 | 23.10 | 5,673.81 | 0.42 | 314,512.16 | zero cached tokens reported |
| 262144 | 56.07 | 4,675.52 | 0.71 | 369,813.29 | zero cached tokens reported |
