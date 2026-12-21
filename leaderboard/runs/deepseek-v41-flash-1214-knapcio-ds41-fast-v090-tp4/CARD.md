# deepseek-v4.1-flash-1214 · SparkModelBench

4x NVIDIA DGX Spark (GB10, 128 GB each, sparkgov 0.1.3 balanced dynamic boost, kernel 7.0.0-1027-nvidia 4 KiB, driver 580.196.07, BIOS 0ACUM028, EC 0x03000d07) · knapcio/ds41-fast v0.9.0 (69d3bbe + feat/completions-api port 4df0710; CUDA 13.5.79 sm_121a + libcublasLt 13.1.1.3; dgx-spark-networking v0.8.0 ring4; 6 opt-in fast-profile flags)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `184a89201a9c`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 11.60 | 1058 |
| node-idempotency | True | True | 22.20 | 2553 |
| go-worker-pool | True | True | 84.30 | 7083 |
| go-transfer-ledger | True | True | 82.70 | 6181 |
| statement-redact | False | False | 95.20 | 9768 |
| stock-transfer | True | True | 8.00 | 380 |
| payment-recovery | False | True | 7.70 | 630 |
| ticket-routing | True | True | 6.50 | 194 |
| evidence-revisions | True | True | 4.60 | 258 |
| multilingual-evidence | True | True | 4.80 | 309 |
| long-context-retrieval | True | True | 2.50 | 104 |
| security-boundary | True | True | 6.90 | 581 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29626 | 3.66 | 0 | 35.06 |
| Long 32K doc | 31,430 | 0.55445 | 1.74 | 0 | 11.59 |
| Overall | 54,957 | 0.87202 | 2.39 | 0 | 46.65 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 70.92 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 13.07 |
| 32768 | 19,115 | 6/6 | 14.42 |
| 65536 | 38,155 | 6/6 | 18.87 |
| 131072 | 72,325 | 6/6 | 24.56 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 128.66 | 40.00 | 4982 | 5/5 |
| prose | 82.43 | 22.96 | 1825 | 5/5 |
| structured | 171.82 | 4.35 | 687 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 91.34 | 102.27 | 0.28 |
| 2 | 130.30 | 74.62 | 0.48 |
| 4 | 180.34 | 56.31 | 0.88 |
| 8 | 249.91 | 37.73 | 0.91 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 15.51 | 1.27, 1.48, 1.76, 2.07 | 1.36 | True |
| 1 | 14.76 | 1.26, 1.51, 1.76, 2.04 | 1.32 | True |
| 2 | 15.06 | 1.28, 1.58, 1.84, 2.12 | 1.34 | True |
| 3 | 14.94 | 1.26, 1.56, 1.78, 2.06 | 1.33 | True |

Median measured wall time **14.94 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.80 | 10,217.13 | 0.05 | 178,615.04 | zero cached tokens reported |
| 32768 | 2.39 | 13,722.16 | 0.12 | 266,047.45 | zero cached tokens reported |
| 65536 | 4.67 | 14,022.86 | 0.23 | 289,950.23 | zero cached tokens reported |
| 131072 | 9.61 | 13,638.27 | 0.43 | 301,904.87 | zero cached tokens reported |
| 262144 | 18.62 | 14,080.44 | 0.75 | 351,615.81 | zero cached tokens reported |
