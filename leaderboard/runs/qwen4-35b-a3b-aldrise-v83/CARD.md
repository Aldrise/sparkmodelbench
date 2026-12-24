# Qwen/Qwen4-35B-A3B · SparkModelBench

1 × NVIDIA DGX Spark (GB10, 128 GiB unified memory, sm_121a) · ALDRISE Engine V8.3 (v8.3.0 @ 23085df3cd9fee65368809a575ce1b2d2db8f66e, bare-metal C++17 q4_http + q4_engine, stock CUDA 13.0)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `efc0a7831c54`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 6.00 | 1089 |
| node-idempotency | True | True | 9.30 | 2059 |
| go-worker-pool | True | True | 48.70 | 3139 |
| go-transfer-ledger | True | True | 50.10 | 5526 |
| statement-redact | True | True | 133.90 | 20419 |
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
| Short mix | 24,205 | 1.32710 | 3.77 | 0 | 9.39 |
| Long 32K doc | 31,466 | 0.62313 | 1.86 | 0 | 5.57 |
| Overall | 55,671 | 0.92921 | 2.53 | 0 | 14.97 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 99.03 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 19,113 | 6/6 | 8.35 |
| 32768 | 38,153 | 6/6 | 14.25 |
| 65536 | 76,233 | 6/6 | 26.77 |
| 131072 | 144,573 | 6/6 | 49.66 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 275.99 | 7.81 | 2172 | 5/5 |
| prose | 135.28 | 8.57 | 1151 | 5/5 |
| structured | 426.88 | 2.36 | 991 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 221.88 | 245.98 | 0.12 |
| 2 | 233.53 | 132.11 | 0.13 |
| 4 | 348.71 | 104.54 | 0.18 |
| 8 | 478.41 | 71.26 | 0.29 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 10.49 | 1.21, 1.37, 1.51, 1.67 | 0.79 | True |
| 1 | 10.61 | 1.15, 1.26, 1.38, 1.52 | 0.77 | True |
| 2 | 10.29 | 1.16, 1.27, 1.38, 1.53 | 0.77 | True |
| 3 | 10.19 | 1.15, 1.27, 1.39, 1.54 | 0.78 | True |

Median measured wall time **10.29 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.46 | 17,653.92 | 0.00 | 3,181,359.22 | zero cached tokens reported |
| 32768 | 1.79 | 18,304.08 | 0.00 | 13,967,604.43 | zero cached tokens reported |
| 65536 | 3.53 | 18,574.43 | 0.00 | 22,298,741.07 | zero cached tokens reported |
| 131072 | 7.10 | 18,469.77 | 0.00 | 31,200,190.43 | zero cached tokens reported |
| 262144 | 14.36 | 18,249.63 | 0.01 | 42,645,843.50 | zero cached tokens reported |
