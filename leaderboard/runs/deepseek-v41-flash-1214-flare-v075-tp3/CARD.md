# DeepSeek-V4.1-Flash · SparkModelBench

3x NVIDIA DGX Spark (GB10, 128 GB unified LPDDR5X each, 384 GB total) · NVIDIA/hyperflare-inference (Flare v0.7.5 native Rust runtime / Helios, ABI 6, RoCE Proxy ABI 15) serving local-inference-lab/DeepSeek-V4.1-Flash-1214-FLARE@gb10 (unified LCM-12 TP=3+TP=4 core, gb10-tp3-cluster deployment, CUDA 13.0 sm_121a prepared CUDA graphs)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `a569d6d688ce`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 15.20 | 1287 |
| node-idempotency | True | True | 23.70 | 2205 |
| go-worker-pool | True | True | 103.70 | 5800 |
| go-transfer-ledger | True | True | 73.20 | 4229 |
| statement-redact | False | False | 137.40 | 9731 |
| stock-transfer | True | True | 5.80 | 449 |
| payment-recovery | False | True | 9.80 | 812 |
| ticket-routing | True | True | 2.70 | 172 |
| evidence-revisions | True | True | 2.90 | 262 |
| multilingual-evidence | True | True | 3.50 | 308 |
| long-context-retrieval | True | True | 2.50 | 70 |
| security-boundary | True | True | 11.40 | 659 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 23,527 | 1.29541 | 3.65 | 0 | 24.32 |
| Long 32K doc | 31,430 | 0.55352 | 1.74 | 0 | 11.06 |
| Overall | 54,957 | 0.87112 | 2.39 | 0 | 35.38 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 114.98 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 14.96 |
| 32768 | 19,115 | 6/6 | 18.35 |
| 65536 | 38,155 | 6/6 | 32.40 |
| 131072 | 72,325 | 6/6 | 49.27 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 89.46 | 60.11 | 5239 | 5/5 |
| prose | 55.94 | 33.26 | 1873 | 5/5 |
| structured | 114.84 | 6.21 | 699 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 66.52 | 71.18 | 0.27 |
| 2 | 97.23 | 55.38 | 0.48 |
| 4 | 146.18 | 40.44 | 0.66 |
| 8 | 185.83 | 26.54 | 0.60 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 21.21 | 1.79, 4.90, 5.19, 5.62 | 0.71 | True |
| 1 | 21.22 | 1.89, 4.40, 4.79, 5.47 | 0.61 | True |
| 2 | 20.81 | 2.11, 6.04, 4.46, 5.03 | 0.57 | True |
| 3 | 21.64 | 2.10, 4.73, 4.62, 6.73 | 0.63 | True |

Median measured wall time **21.22 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 0.79 | 10,364.81 | 0.01 | 632,098.77 | zero cached tokens reported |
| 32768 | 2.67 | 12,296.38 | 0.02 | 1,383,316.45 | zero cached tokens reported |
| 65536 | 5.18 | 12,652.73 | 0.05 | 1,267,890.65 | zero cached tokens reported |
| 131072 | 10.26 | 12,778.84 | 0.06 | 2,316,414.53 | zero cached tokens reported |
| 262144 | 20.80 | 12,600.61 | 0.26 | 1,011,502.41 | zero cached tokens reported |
