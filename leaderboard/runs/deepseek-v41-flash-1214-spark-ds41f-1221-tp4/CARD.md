# deepseek-v4.1-flash · SparkModelBench

4x NVIDIA DGX Spark (GB10, 128 GB each, sparkgov 0.1.3 balanced dynamic boost, kernel 7.0.0-1027-nvidia 4 KiB, driver 580.196.07, BIOS 0ACUM028, EC 0x03000d07) · christopherowen/spark-ds41f spark-ds41f-1221 (4167330a, spark-ds41f:1221; vllm f07ca06331e1 + 44 patches, tilelang v0.1.16, dgx-spark-networking 0.9.4, CUDA 13.5.79)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `184a89201a9c`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 12.00 | 1111 |
| node-idempotency | True | True | 24.40 | 3054 |
| go-worker-pool | True | True | 66.10 | 4319 |
| go-transfer-ledger | True | True | 97.40 | 7433 |
| statement-redact | False | False | 186.80 | 19996 |
| stock-transfer | True | True | 4.70 | 398 |
| payment-recovery | True | True | 6.70 | 699 |
| ticket-routing | True | True | 2.70 | 223 |
| evidence-revisions | True | True | 3.00 | 291 |
| multilingual-evidence | True | True | 3.00 | 309 |
| long-context-retrieval | True | True | 2.20 | 127 |
| security-boundary | True | True | 8.40 | 710 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29418 | 3.65 | 0 | 22.20 |
| Long 32K doc | 31,430 | 0.55310 | 1.74 | 0 | 6.59 |
| Overall | 54,957 | 0.87036 | 2.39 | 0 | 28.78 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 47.85 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 6.74 |
| 32768 | 19,115 | 6/6 | 9.08 |
| 65536 | 38,155 | 6/6 | 12.94 |
| 131072 | 72,325 | 6/6 | 19.09 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 132.65 | 37.30 | 4967 | 5/5 |
| prose | 84.33 | 18.64 | 1586 | 5/5 |
| structured | 174.01 | 4.50 | 695 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 89.61 | 106.62 | 0.42 |
| 2 | 132.80 | 76.50 | 0.53 |
| 4 | 194.23 | 54.83 | 0.52 |
| 8 | 289.12 | 42.08 | 0.61 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 15.15 | 1.62, 2.06, 2.59, 3.27 | 0.35 | True |
| 1 | 14.46 | 1.24, 1.69, 2.23, 2.86 | 0.36 | True |
| 2 | 15.50 | 1.23, 2.53, 3.04, 3.63 | 0.81 | True |
| 3 | 14.91 | 1.24, 1.68, 2.28, 2.86 | 0.47 | True |

Median measured wall time **14.91 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.75 | 10,917.41 | 0.27 | 30,956.66 | zero cached tokens reported |
| 32768 | 2.17 | 15,110.07 | 0.29 | 111,553.30 | zero cached tokens reported |
| 65536 | 4.07 | 16,116.64 | 0.39 | 169,071.49 | zero cached tokens reported |
| 131072 | 7.80 | 16,800.13 | 0.45 | 288,823.17 | zero cached tokens reported |
| 262144 | 15.73 | 16,668.40 | 0.37 | 708,903.48 | zero cached tokens reported |
