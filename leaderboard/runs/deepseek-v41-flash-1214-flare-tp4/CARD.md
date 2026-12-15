# DeepSeek-V4.1-Flash · SparkModelBench

4x NVIDIA DGX Spark (GB10, 128 GB unified LPDDR5X each, 512 GB total) · NVIDIA/hyperflare-inference (Flare native Rust runtime / Helios, ABI 6, RoCE Proxy ABI 15, main/PR #1125 8fc55a79) serving local-inference-lab/DeepSeek-V4.1-Flash-1214-FLARE@gb10 (CUDA 13.0 sm_121a prepared CUDA graphs)

Serving measurements and quality tasks by **Alex Ellis, OpenFaaS Ltd**. [RigMark](https://github.com/alexellis/rigmark) · [RigMark Quality](https://github.com/alexellis/rigmark-quality). Enntity adds staggered C4, prompt NLL, and 2-hop long-context needles.

Comparison `dsv41-1214-flare-tp4-20261215` · suite `1d7e59cd7261`

## RigMark Quality · task completion

| Task | Checks passed | Finished | Seconds | Output tokens |
|---|---|---|---:|---:|
| python-expiry | True | True | 10.50 | 1105 |
| node-idempotency | True | True | 14.70 | 1719 |
| go-worker-pool | True | True | 74.10 | 4729 |
| go-transfer-ledger | True | True | 60.50 | 3853 |
| statement-redact | False | True | 168.30 | 14837 |
| stock-transfer | True | True | 4.40 | 395 |
| payment-recovery | False | True | 7.20 | 718 |
| ticket-routing | True | True | 2.70 | 204 |
| evidence-revisions | True | True | 2.50 | 262 |
| multilingual-evidence | True | True | 3.30 | 339 |
| long-context-retrieval | True | True | 2.30 | 86 |
| security-boundary | True | True | 6.80 | 530 |

## Enntity · prompt NLL

Compare matching buckets and tokenizers. Lower NLL means higher geometric mean probability on these tokens. Prompt logprobs cannot establish decode parity.

Unsupported: echo: HTTP 400: {"error":{"type":"invalid_request_error","message":"prompt logprobs are not available in this model core; export with --prompt-logprobs","param":null,"code":"invalid_request_error"}}; prompt_logprobs: HTTP 400: {"error":{"type":"invalid_request_error","message":"prompt logprobs are not available in this model core; export with --prompt-logprobs","param":null,"code":"invalid_request_error"}}; sglang_generate: HTTP 404: Not Found.

## Enntity · long-context 2-hop needles

Overall: **24/24** (100.00%) in 92.08 s.

| Target depth | Median prompt tokens | Passed | Seconds |
|---:|---:|---:|---:|
| 16384 | 9,595 | 6/6 | 10.40 |
| 32768 | 19,115 | 6/6 | 16.50 |
| 65536 | 38,155 | 6/6 | 24.49 |
| 131072 | 72,325 | 6/6 | 40.69 |

## RigMark · generation, median

| Workload | Tok/s | Last output (s) | Output tokens | Gates |
|---|---:|---:|---:|---:|
| code | 111.10 | 44.53 | 5322 | 5/5 |
| prose | 69.83 | 24.25 | 1700 | 5/5 |
| structured | 151.33 | 5.06 | 724 | 5/5 |

## RigMark · concurrency

Code prompts started together, 256 output tokens each, median of 3 rounds. Aggregate throughput includes prefill and scheduling.

| Requests | Aggregate tok/s | Per-stream tok/s | Per-stream TTFT (s) |
|---:|---:|---:|---:|
| 1 | 85.01 | 92.20 | 0.24 |
| 2 | 117.90 | 67.80 | 0.49 |
| 4 | 180.71 | 51.18 | 0.54 |
| 8 | 253.21 | 35.73 | 0.78 |

## SparkGLM · staggered C4

| Round | Wall (s) | Stream TTFT (s) | Longest visible gap (s) | Full streams |
|---|---:|---|---:|---|
| warmup | 18.44 | 1.53, 3.97, 4.38, 5.01 | 0.89 | True |
| 1 | 17.00 | 1.98, 4.00, 4.54, 4.17 | 0.67 | True |
| 2 | 17.39 | 1.98, 3.93, 4.53, 4.13 | 0.65 | True |
| 3 | 17.27 | 1.97, 3.98, 4.60, 4.21 | 0.66 | True |

Median measured wall time **17.27 s**.

## RigMark · prefill

| Prompt tokens | First TTFT (s) | First tok/s | Replay TTFT (s) | Replay tok/s | First cache evidence |
|---:|---:|---:|---:|---:|---|

**prefill harness error** — HTTP Error 404: Not Found
