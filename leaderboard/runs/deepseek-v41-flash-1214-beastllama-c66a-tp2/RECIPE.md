# BeastLlama 1214 on two DGX Sparks

**12/12 RigMark Quality work checks passed. 11/12 conversations finished.** The `statement-redact` conversation timed out. The runner recorded 304.6 seconds including grading. Its work passed the public check and both hidden checks. The [original scorecard](CARD.md) reports both outcomes for every task.

The same run passed all 15 decode completion gates and all 24 two-hop retrieval queries. Across three scored staggered C4 rounds, all 12 streams delivered 400 tokens each with zero reported cached input tokens. Median wall time was **33.93 s**. The slowest first token took **17.04 s** and the longest visible pause was **485.17 ms**. This is one measurement of this configuration.

## Configuration

- Two NVIDIA DGX Spark systems with GB10 GPUs and 128 GB unified memory each, TP=2, dual-rail ConnectX-7 RoCE v2, stock GPU clocks. The client ran on rank 0 over loopback. No other inference traffic ran on the pair.
- [DeepSeek-V4.1-Flash-1214](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/tree/8108c1f477ea07125394e8be834696f6f9b13cfe) with BeastLlama SuperV2 StageB mixed fractional EXL3 weights. The 2.95694 bits per weight figure covers routed experts including scales. The engine retains all 384 experts and selects six plus the shared expert per token.
- This 1214 checkpoint and StageB recipe are separate from the earlier [Phase 17 T5 EAQ recipe](../deepseek-v41-flash-beastllama-p17-tp2/entry.json). The submitted build is a private TensorFold Zig derivative. The hashes below identify the build. This submission contains measurements and the serving configuration only.
- The context ceiling was 1,048,576 tokens with vision enabled. The prefill lane measured through 256K and the retrieval lane through 128K. The server had eight lanes, 1,050,624 shared KV positions, a 480 MiB prefix cache and 2,048-row prefill members in groups of up to eight.
- The target used FP8 quantization and dequantization for window KV and packed 4-bit compressed rows with scales. Eligible dense FP8 prefill started at a logical prompt length of 4,096. The engine used a two-half MoE schedule, row-sharded mHC and predictive service for active streams.
- Generation used native DSpark K4 with strict target verification, suffix proposals and greedy service during long prefills. The four- and eight-stream draft caps were five and three. Prompt NLL used chunked teacher forcing on the same loaded target, scoring the supplied next tokens without drafting.
- One uninterrupted run on 2026-12-22 from 11:14:53 to 11:52:46 UTC. The suite selected a fresh trial. Effort was `xhigh` on lanes supporting it. The server honored requested temperature zero. The automatic answer reserve was enabled with the suite's output limits unchanged.
- The appliance description in [result.json](result.json) refers to dedicated timing and parity probes, which were disabled. Routine host timing spans and SparkDash monitoring remained enabled.

## Measurement record

[Suite commit](https://github.com/Enntity/sparkmodelbench/tree/a0ecc1c19817b3f444268a8fc01eaf3f0803851c) · [RigMark](https://github.com/alexellis/rigmark/tree/946394fa53db83a6865f6e3ae56594e1c299fb2a) · [RigMark Quality](https://github.com/Enntity/rigmark-quality/tree/452be9d2a9bb19c1085b8048991f6263df9f1b5f)

The seven lanes ran in the order recorded in [result.json](result.json). SparkIndex 2.2 gave **75.4402** in a local build against [this leaderboard snapshot](https://github.com/Enntity/sparkmodelbench/tree/479627b0a8669e0df210e1c8685c459108a57f62). The live board recalculates scores against the current comparison set.

| SHA-256 identity | Digest |
|---|---|
| c66a source | `4fc093e7d55fa75b1a87470385cb8ecd86eaeef3ab424840d3f532e45438bef1` |
| Runtime manifest | `dda9858eafa438af02a8a65a9eda7c461c44ef5fd753f4f0ee7c725b51de2c7c` |
| tensorfold-native | `c8179b85c9e565908f2b338c6cbb26e00bd0e7249a077881675cd2a7fe5d7bf8` |
| tf-dsv41-lanes | `652ae69f40bc41b5e88e5e54d286bc82ca9b3f66be651fa7fa20fae979915397` |
| Serving image | `3ae523b253bef75fb3dc292ff36cfffe369912424e77c731f7dff4bf313d74eb` |
| Quality runtime image | `f2c7ef0648a92d591d35aa1dc34952e3cda48108ec0eafe8d3f021c5a670bf58` |
| Serving flags | `a2c6d2a7edd4a336891bdb1b2d11a65be118c2f8578ef5db284aa1cec570b2c3` |
| SparkIndex build.py | `c4d3f98987009bfe0e50085642bffaa749b29bfb47ac494467b0506148890688` |
| SparkIndex policy.py | `1f00c6cbf355f79b948c6977f349bc6d444bcad302f112f4f1bbac787c42f952` |
| [result.json](result.json) | `b7d0aacc04c332953007efde24f34fa0f196b4a40f054cbd961dcf354dca3c7f` |
| [concurrency.json](concurrency.json) | `1ceb2c38cf70c38873d8a7c5f5be7da7aaf38790a36101320efdc9176db437c0` |
| [CARD.md](CARD.md) | `4935f36d880093117a8545370e1dd4350188b83b174133b6f1f0b780b9b81e6a` |

<details>
<summary>Recorded serving flags</summary>

```text
SPARK_ATTIC=0
TF_AI_OPS_SPANS=1
TF_DSV41_SUFFIX_GATE=1
TF_DS_ADMIT_DEADLINE=1
TF_DS_ADMIT_FAIR=1
TF_DS_ASYNC_GA=1
TF_DS_ASYNC_GM=1
TF_DS_CHAIN_KEYED5=1
TF_DS_COALESCED_TOPK=0
TF_DS_CONCURRENT_CHUNK=128
TF_DS_DSML_FAST=1
TF_DS_DSML_MULTI=1
TF_DS_DSML_PLD=1
TF_DS_ENGRAM_AIO=1
TF_DS_FINE_SNAPSHOT_RESERVE=16
TF_DS_FREERIDE_SCHED=1
TF_DS_GM_FP8=2
TF_DS_GM_FP8_MIN_SEQ=1024
TF_DS_GRAPH_CAP=64
TF_DS_IDX_SPLIT=1
TF_DS_MHC_TP2_SHARD=1
TF_DS_MOE_BUDGET=0
TF_DS_MOE_GROUP=8
TF_DS_MOE_TWO_HALF=1
TF_DS_MULTI_CAP=5,3
TF_DS_P184_FP32_DECODE=1
TF_DS_P184_PROMPT_CLOCK=0
TF_DS_P187_KEYED_SURVIVAL=1
TF_DS_PACK_PREFILL=0
TF_DS_PF_ROWS=2048
TF_DS_PLD_MAX8=1
TF_DS_R26_INTERLEAVE=1
TF_DS_ROUND_MS=34.1,38.4,42.9,47.0,51.9,56.1,60.3,64.3,67.9,71.4,74.8,78.1,81.4,84.7,87.9,91.1,94.3,97.3,100.3,103.3,106.3,109.3,112.3,115.3,118.3,121.3,124.3,127.3,130.3,133.3,136.3,139.3
TF_DS_ROUND_ROWS=48
TF_DS_SC_BASE_MS=34.0
TF_DS_SC_SLOPE=3.8
TF_DS_SECSD_CHAIN10=1
TF_DS_SERVE_CPUS=0-15,18-19
TF_DS_SHORT_CHAT_CACHE=1
TF_DS_STRICT_VERIFY=1
TF_DS_THINK_CAP_DEFAULT=1
TF_DS_W10_ANSWER_RESERVE=1
TF_DS_W10_ASSISTANT_MARK=1
TF_DS_W10_ATTN_POOL=1
TF_DS_W10_ATTN_SIDE=0
TF_DS_W10_BATCH_COUPLED=1
TF_DS_W10_CALL_CHAIN=1
TF_DS_W10_CALL_PREFIX=1
TF_DS_W10_CAUSAL_REPLAY=0
TF_DS_W10_COLD_BUNDLE=1
TF_DS_W10_COLD_FIRST=1
TF_DS_W10_COLD_FIX=1
TF_DS_W10_COLD_TRACE=0
TF_DS_W10_COMPACT_BLOCKS=1
TF_DS_W10_COUPLE4=1
TF_DS_W10_DENSE_SEQUENCE=1
TF_DS_W10_DN128_REPLAN=1
TF_DS_W10_DRAFT_RAM=1
TF_DS_W10_EARLY_TOP=1
TF_DS_W10_ENGRAM_SCRATCH=1
TF_DS_W10_FAIR_ENTRY=1
TF_DS_W10_FAST_CONC=1
TF_DS_W10_FAST_REJOIN=1
TF_DS_W10_FG_BOUNDED=1
TF_DS_W10_FG_QUEUE=1
TF_DS_W10_FG_SECOND=1
TF_DS_W10_FINISH_TAIL=1
TF_DS_W10_GAP_SHORT=1
TF_DS_W10_GATHER_FENCE=1
TF_DS_W10_GRAPH_ROOM=1
TF_DS_W10_GREEDY_COST=0
TF_DS_W10_HEARTBEAT_MS=105
TF_DS_W10_INTERACTIVE_IO=1
TF_DS_W10_JOIN13=1
TF_DS_W10_JOIN8=1
TF_DS_W10_KEEP_SIBLING=1
TF_DS_W10_LAST_HEAD=1
TF_DS_W10_LAYER_TURNS=1
TF_DS_W10_LIVE_TAIL=1
TF_DS_W10_LONG_ENTRY=1
TF_DS_W10_LONG_TOOL_FLOOR=1
TF_DS_W10_MEMBER_INDEX=1
TF_DS_W10_MEMBER_INDEX_PROBE=0
TF_DS_W10_MERGE_TURN=1
TF_DS_W10_MHC_FINISH=1
TF_DS_W10_MIDRANGE=1
TF_DS_W10_MULTI_COST=0
TF_DS_W10_NESTED_GREEDY=1
TF_DS_W10_NUMERIC_DRAFT=1
TF_DS_W10_PACK_PICK=1
TF_DS_W10_PANEL_OVERLAP=0
TF_DS_W10_PREDICTIVE_TURN=1
TF_DS_W10_PRIME13=1
TF_DS_W10_REJOIN_CREDIT=1
TF_DS_W10_REPLAY_MATCH=1
TF_DS_W10_ROLE_PAIR=1
TF_DS_W10_ROUTE_TURN=1
TF_DS_W10_ROW_ENGRAM=1
TF_DS_W10_SHORT_CADENCE=1
TF_DS_W10_SHORT_INDEX=1
TF_DS_W10_SHORT_JOIN=1
TF_DS_W10_SINGLE_FRAME_CHAT=1
TF_DS_W10_SOLO_COUPLED=1
TF_DS_W10_SOLO_FOLD=0
TF_DS_W10_STABLE_REPLAY=1
TF_DS_W10_TAIL_FOLD=1
TF_DS_W10_TEXT_TURN=1
TF_DS_W10_TOOL_VALUE=1
TF_DS_W10_TURN_COST=0
TF_DS_W10_TURN_IO=1
TF_DS_W10_UNIQUE_ROWS=1
TF_DS_W10_VISION_POOL=1
TF_DS_W10_WHOLE_TERMINAL=1
TF_DS_W10_WIDE_SUFFIX=1
TF_DS_WARM_GAP=1
TF_DS_WARM_RING_MAPS=1
TF_DS_WARM_TAIL=1
TF_DS_X3GM_BM96=1
TF_DS_X3GM_K2_WORKLIST=1
TF_EXL3_L2_DISCARD=0
TF_R32_MOE=0
TF_RDMA_F16=0
TF_RDMA_PROXY_CPU=16
TF_W44_MASS=off
```

</details>

## Credits

Thank you to DeepSeek, Jay Leaton and the [TensorFold contributors](https://github.com/ashhart/TensorFold), and turboderp for [ExLlamaV3](https://github.com/turboderp-org/exllamav3). Alex Ellis and OpenFaaS Ltd created RigMark and RigMark Quality (MIT). Enntity maintains SparkModelBench (AGPL-3.0-only), its scoring and the additional evaluation lanes.

Thank you to [RunPod](https://www.runpod.io) (RunPod.io) for the on-demand multi-GPU compute behind our earlier speculative drafter training, teacher capture and EXL3 calibration and polishing. It helped us develop improvements we can share with the local AI community. This benchmark ran entirely on the two local Sparks.
