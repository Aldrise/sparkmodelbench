# Qwen/Qwen4-35B-A3B · SparkModelBench

1 × NVIDIA DGX Spark (GB10, 128 GiB unified memory, sm_121a) · ALDRISE Engine V8.3.1 (4fb6cde15ec3935744b2760e00cbd273bfcbf9da, bare-metal C++17 q4_http + q4_engine with native CUDA Vision + Video, stock CUDA 13.0)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `832dc9537d4f`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 6.10 | 1089 |
| node-idempotency | True | True | 9.00 | 2020 |
| go-worker-pool | True | True | 47.70 | 3145 |
| go-transfer-ledger | True | True | 49.60 | 5477 |
| statement-redact | True | True | 115.30 | 17721 |
| stock-transfer | True | True | 1.90 | 332 |
| payment-recovery | True | True | 3.30 | 642 |
| ticket-routing | True | True | 1.20 | 191 |
| evidence-revisions | True | True | 1.50 | 265 |
| multilingual-evidence | True | True | 1.70 | 325 |
| long-context-retrieval | True | True | 2.00 | 142 |
| security-boundary | True | True | 6.80 | 841 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 24,205 | 1.32710 | 3.77 | 0 | 9.99 |
| Long 32K doc | 31,466 | 0.62313 | 1.86 | 0 | 5.61 |
| Overall | 55,671 | 0.92921 | 2.53 | 0 | 15.60 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 99.20 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 8.33 |
| 32768 | 38,153 | 6/6 | 14.27 |
| 65536 | 76,233 | 6/6 | 26.83 |
| 131072 | 144,573 | 6/6 | 49.77 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 275.77 | 7.80 | 2172 | 5/5 |
| prose | 136.23 | 8.53 | 1151 | 5/5 |
| structured | 428.36 | 2.36 | 991 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 224.07 | 249.99 | 0.10 |
| 2 | 249.25 | 134.58 | 0.12 |
| 4 | 403.75 | 110.78 | 0.16 |
| 8 | 479.88 | 70.66 | 0.26 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 10.44 | 1.20, 1.34, 1.50, 1.64 | 0.80 | True |
| 1 | 10.33 | 1.13, 1.25, 1.38, 1.52 | 0.78 | True |
| 2 | 10.02 | 1.14, 1.26, 1.39, 1.54 | 0.79 | True |
| 3 | 10.00 | 1.15, 1.27, 1.42, 1.57 | 0.79 | True |

Median measured wall time **10.02 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.47 | 17,553.03 | 0.00 | 3,434,800.84 | zero cached tokens reported |
| 32768 | 1.79 | 18,296.42 | 0.00 | 12,574,059.86 | zero cached tokens reported |
| 65536 | 3.54 | 18,487.10 | 0.00 | 19,545,481.66 | zero cached tokens reported |
| 131072 | 7.12 | 18,422.25 | 0.00 | 32,411,473.79 | zero cached tokens reported |
| 262144 | 14.39 | 18,220.99 | 0.01 | 49,228,920.19 | zero cached tokens reported |
