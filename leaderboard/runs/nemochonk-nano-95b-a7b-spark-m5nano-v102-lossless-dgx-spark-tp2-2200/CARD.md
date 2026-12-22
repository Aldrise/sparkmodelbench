# mistralai/NemoChonk-Nano-95B-A7B-Preview · SparkModelBench

2x NVIDIA DGX Spark (GB10, SM121, 2x 123.18 GiB UMA, dual 200GbE ConnectX-7 RoCEv2) · spark-m5nano v1.0.2 (vLLM V1 8f3312602-m5nano, Wave 6E/6F)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `sparkmodelbench-v1` · suite `8efa24774315`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 17.90 | 1100 |
| node-idempotency | True | True | 22.40 | 1630 |
| go-worker-pool | True | True | 290.70 | 11189 |
| go-transfer-ledger | True | True | 121.80 | 7173 |
| statement-redact | False | True | 126.30 | 8018 |
| stock-transfer | True | True | 3.10 | 168 |
| payment-recovery | True | True | 8.10 | 540 |
| ticket-routing | True | True | 4.40 | 297 |
| evidence-revisions | True | True | 4.60 | 326 |
| multilingual-evidence | True | True | 4.00 | 268 |
| long-context-retrieval | True | True | 3.70 | 96 |
| security-boundary | True | True | 6.10 | 456 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

| Bucket | Scored tokens | Mean NLL (nats) | Perplexity | Non-finite | Seconds |
|---|---:|---:|---:|---:|---:|
| Short mix | 22,711 | 1.45218 | 4.27 | 0 | 13.36 |
| Long 32K doc | 29,673 | 0.64727 | 1.91 | 0 | 10.39 |
| Overall | 52,384 | 0.99624 | 2.71 | 0 | 23.75 |

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 69.74 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,580 | 6/6 | 8.36 |
| 32768 | 19,100 | 6/6 | 12.25 |
| 65536 | 38,140 | 6/6 | 19.04 |
| 131072 | 72,310 | 6/6 | 30.09 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 85.50 | 56.13 | 4984 | 5/5 |
| prose | 94.64 | 23.84 | 2106 | 5/5 |
| structured | 103.58 | 9.28 | 943 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 71.41 | 74.40 | 0.16 |
| 2 | 111.36 | 60.53 | 0.22 |
| 4 | 193.81 | 53.46 | 0.28 |
| 8 | 297.25 | 41.84 | 0.34 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 18.98 | 2.24, 3.60, 4.95, 6.30 | 2.36 | True |
| 1 | 18.89 | 2.23, 3.61, 4.95, 6.29 | 2.36 | True |
| 2 | 19.22 | 2.23, 3.61, 4.95, 6.30 | 2.36 | True |
| 3 | 19.03 | 2.22, 3.61, 4.95, 6.30 | 2.35 | True |

Median measured wall time **19.03 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|
| 8192 | 1.21 | 6,801.10 | 0.38 | 21,548.54 | zero cached tokens reported |
| 32768 | 4.88 | 6,721.79 | 0.38 | 86,123.02 | zero cached tokens reported |
| 65536 | 10.21 | 6,417.79 | 0.48 | 136,595.65 | zero cached tokens reported |
| 131072 | 22.21 | 5,900.22 | 0.47 | 278,713.52 | zero cached tokens reported |
| 262144 | 53.81 | 4,871.70 | 0.76 | 343,449.48 | zero cached tokens reported |
