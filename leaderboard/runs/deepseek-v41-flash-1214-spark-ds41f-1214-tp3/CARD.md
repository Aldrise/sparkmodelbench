# DeepSeek-V4.1-Flash-1214 · SparkModelBench

3x NVIDIA GB10 (128 GB unified LPDDR5X each, 384 GB total): 2x NVIDIA DGX Spark + 1x ASUS GX10 · vLLM 0.35.0rc1.dev499+gf07ca0633 (vllm-project/vllm 0.35 @ f07ca06331e1, spark-ds41f-1214 candidate-83 24-patch series, patch head 596a7f5a, tree 4b234236) + spark_ds41 0.1.0 runtime (tree 7ba33681), TileLang v0.1.16 (14 patches), NCCL v2.32.3-1 (4 patches), sparknet v0.6.0 (2 patches); CUDA 13.5.79, PyTorch 2.16, Python 3.14.10

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `b21885d10715`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 10.20 | 936 |
| node-idempotency | True | True | 19.60 | 1927 |
| go-worker-pool | True | True | 127.00 | 8524 |
| go-transfer-ledger | True | True | 159.20 | 8861 |
| statement-redact | False | False | 150.20 | 12794 |
| stock-transfer | True | True | 4.80 | 395 |
| payment-recovery | True | True | 7.70 | 749 |
| ticket-routing | True | True | 3.70 | 282 |
| evidence-revisions | True | True | 3.10 | 295 |
| multilingual-evidence | True | True | 3.40 | 309 |
| long-context-retrieval | True | True | 3.40 | 127 |
| security-boundary | True | True | 11.10 | 795 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29704 | 3.66 | 0 | 19.84 |
| Long 32K doc | 31,430 | 0.55390 | 1.74 | 0 | 11.02 |
| Overall | 54,957 | 0.87204 | 2.39 | 0 | 30.86 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 72.93 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 10.14 |
| 32768 | 19,115 | 6/6 | 13.56 |
| 65536 | 38,155 | 6/6 | 19.23 |
| 131072 | 72,325 | 6/6 | 30.00 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 105.82 | 53.60 | 5762 | 5/5 |
| prose | 63.67 | 23.32 | 1458 | 5/5 |
| structured | 136.01 | 5.36 | 687 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 76.57 | 83.69 | 0.30 |
| 2 | 120.73 | 67.19 | 0.34 |
| 4 | 157.61 | 44.69 | 0.44 |
| 8 | 237.93 | 33.08 | 0.59 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 21.60 | 2.26, 3.82, 5.44, 7.15 | 0.89 | True |
| 1 | 21.22 | 2.26, 3.79, 5.43, 7.09 | 0.88 | True |
| 2 | 21.17 | 2.26, 3.80, 5.44, 7.11 | 0.87 | True |
| 3 | 21.04 | 2.35, 3.91, 5.56, 7.23 | 0.88 | True |

Median measured wall time **21.17 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.22 | 6,709.01 | 0.23 | 36,120.89 | zero cached tokens reported |
| 32768 | 4.24 | 7,729.62 | 0.24 | 137,816.75 | zero cached tokens reported |
| 65536 | 8.27 | 7,929.04 | 0.25 | 266,125.23 | zero cached tokens reported |
| 131072 | 16.45 | 7,969.29 | 0.26 | 503,944.76 | zero cached tokens reported |
| 262144 | 33.22 | 7,891.08 | 0.28 | 920,077.92 | zero cached tokens reported |
