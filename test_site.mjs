// SPDX-License-Identifier: AGPL-3.0-only
// Run: node --test test_site.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { FACTS, USES, clock, loadBoard, menu, readLink, replay, view, writeLink } from "./site/picks.mjs";

const data = JSON.parse(readFileSync(new URL("./site/data/leaderboard.json", import.meta.url)));
const board = loadBoard(data);
const open = (query) => readLink(query, board);

// A small board with known answers.
const run = (id, over = {}) => ({
  id, model_family: "M-1", model_display: "M-1", tp_tier: "tp1-128gb", is_current_best: true,
  engine_display: id, precision_short: "FP8", precision: { target: "native", kv: "bf16" }, checkpoint_use: "modified", appliance: { model: "org/M-1" }, hardware_group: "1× DGX Spark", source_url: "https://example.com/" + id, date: "2026-01-02",
  composite: { total: 80, total_exact: 80, subscores: { task_checks: 16, task_speed: 0, decode_gates: 5, needles: 12, fidelity_short: 4, fidelity_32k: 4 } },
  metrics: { decode: { code: { tokens_s: 100 } }, prefill: { 8192: { cold_ttft_s: 1 }, 32768: { cold_ttft_s: 4, cold_tokens_s: 8000 } }, concurrency: {}, quality: { passed: 12, total: 12 } },
  badges: { native: false, lossy: null, incomplete: null }, ...over,
});
const scored = (id, total, code, over = {}) => {
  const r = run(id, over);
  r.composite = { ...r.composite, total, total_exact: total };
  r.metrics = { ...r.metrics, decode: { code: { tokens_s: code } } };
  return r;
};
const small = (...runs) => loadBoard({ runs });
const at = (b, over = {}) => view(b, { model: "M-1", tier: 1, use: "everything", unchanged: false, run: null, ...over });

test("links the README and old pages already use still open the right model", () => {
  assert.equal(open("?model=Qwen3.8-Flash-Next").model, "Qwen3.8-Flash-Next");
  assert.equal(open("?model=qwen38-27b").model, "Qwen3.8-27B");
  assert.equal(open("?family=ling").model, "Ling-3.2-air");
  const tiered = open("?tier=tp2-256gb&model=GLM-5.3-Flash");
  assert.deepEqual([tiered.model, tiered.tier], ["GLM-5.3-Flash", 2]);
});

test("every ?run= link opens its own model and tier, archived runs included", () => {
  for (const r of data.runs) {
    const s = open("?run=" + r.id.toUpperCase()), v = view(board, s);
    assert.equal(s.model, r.model_family);
    assert.equal(s.tier, Number(r.tp_tier[2]));
    assert.ok(v.top.id === r.id || v.rival.id === r.id, r.id);
  }
});

test("old sort links choose the matching use", () => {
  assert.equal(open("?sort=decode_code").use, "code");
  assert.equal(open("?sort=prefill_32k").use, "documents");
  assert.equal(open("?sort=c8_agg").use, "users");
  assert.equal(open("?sort=quality").use, "answers");
  assert.equal(open("?sort=engine").use, "everything");
});

test("a model variant or engine search opens that run", () => {
  const variant = open("?model=lingsante");
  assert.equal(variant.model, "Ling-3.2-air");
  assert.equal(data.runs.find((r) => r.id === variant.run).model_display, "LingSante-3.1-air-VL");
  const engine = open("?model=GLM-5.3-Flash&q=sparkglm");
  assert.match(board.byId.get(engine.run).full, /sparkglm/i);
});

test("a bad or hostile link falls back to a real view", () => {
  for (const q of ["", "?model=nope&tier=tp9", "?for=constructor&run=__proto__", "?model=%3Cscript%3E", "?tier=tp4-512gb&model=Ling-3.2-air", "?q=zzzz", "?%E0%A4%A"]) {
    const s = open(q);
    assert.ok(Object.hasOwn(USES, s.use));
    assert.ok(view(board, s).top, q);
  }
});

test("links round trip", () => {
  for (const { model, tier } of board.groups) for (const use of Object.keys(USES)) for (const unchanged of [false, true]) {
    const state = { model, tier, use, unchanged, run: null };
    assert.deepEqual(open(writeLink(state)), state);
  }
});

test("every view of the real board reads cleanly", () => {
  for (const { model, tier, engines } of board.groups) for (const use of Object.keys(USES)) for (const unchanged of [false, true]) for (const rival of [null, ...engines]) {
    const v = view(board, { model, tier, use, unchanged, run: rival && rival.id });
    const text = JSON.stringify([v.reason, v.weights.says, v.weights.offer, v.weights.action, v.cautions, v.race.title, v.race.note, v.facts,
      v.rows.map(({ engine, ...row }) => [engine.name, engine.setup, row])]);
    assert.doesNotMatch(text, /undefined|NaN|null|\[object|[−+]0\.000/, `${model}/${tier}/${use}`);
    const names = v.rows.map((r) => r.engine.name);
    assert.equal(new Set(names).size, names.length, `duplicate name in ${model}/${tier}`);
    if (v.rival) assert.notEqual(v.rival, v.top);
  }
});

test("the overall pick is the board's highest SparkIndex", () => {
  for (const { model, tier } of board.groups) {
    const best = Math.max(...data.runs.filter((r) => r.is_current_best && r.model_family === model && Number(r.tp_tier[2]) === tier).map((r) => r.composite.total_exact));
    assert.equal(view(board, { model, tier, use: "everything", run: null }).top.exact, best);
  }
});

test("receipts point at a folder that exists", () => {
  for (const e of board.byId.values()) {
    const slug = decodeURIComponent(e.receipts.split("/runs/")[1]);
    assert.ok(existsSync(new URL(`./leaderboard/runs/${slug}/result.json`, import.meta.url)), slug);
  }
});

test("only https engine links are used", () => {
  const v = at(small(run("A", { source_url: "javascript:alert(1)" })));
  assert.equal(v.top.source, v.top.receipts);
});

test("the pick changes with the use, and says where it stands overall", () => {
  const b = small(scored("Good", 90, 50), scored("Quick", 70, 100));
  assert.equal(at(b).top.name, "Good");
  const v = at(b, { use: "code" });
  assert.equal(v.top.name, "Quick");
  assert.match(v.reason, /100% faster than Good/);
  assert.match(v.reason, /places 2 of 2, behind Good/);
});

test("correct answers ignore task speed", () => {
  const slow = scored("Right", 70, 50), fast = scored("Fast", 90, 90);
  fast.composite.subscores = { ...fast.composite.subscores, task_checks: 12, task_speed: 4 };
  assert.equal(at(small(slow, fast), { use: "answers" }).top.name, "Right");
});

test("a close race says so, ties share a place, and one engine has no place", () => {
  const close = at(small(scored("A", 90, 50), scored("B", 89.5, 50), scored("C", 89.5, 50), scored("D", 70, 50)));
  assert.match(close.reason, /2 others are within a point/);
  assert.deepEqual(close.rows.map((r) => r.place), [1, 2, 2, 4]);
  const solo = at(small(scored("A", 90, 50)));
  assert.match(solo.reason, /only engine tested/);
  assert.equal(solo.rows[0].place, "–");
  assert.equal(solo.rival, null);
});

test("engines with no result for a use rank last without a place", () => {
  const v = at(small(scored("A", 90, null), scored("B", 80, 50)), { use: "code" });
  assert.deepEqual(v.rows.map((r) => [r.engine.name, r.place]), [["B", 1], ["A", "–"]]);
});

test("the replay leaves prompt reading out for both when one is unmeasured", () => {
  const a = scored("A", 90, 100), b = scored("B", 80, 100);
  b.metrics = { ...b.metrics, prefill: {} };
  const v = at(small(a, b));
  assert.deepEqual([replay(v.race, v.top).wait, replay(v.race, v.rival).wait], [0, 0]);
  assert.match(v.race.note, /not measured for B/);
  assert.equal(v.race.title, "A dead heat");
});

test("the race headline agrees with the timers", () => {
  for (const { model, tier, engines } of board.groups) for (const use of Object.keys(USES)) for (const e of engines) {
    const v = view(board, { model, tier, use, run: e.id }), said = /finishes ([\d.]+) s sooner/.exec(v.race.title);
    if (!said) continue;
    const [x, y] = [v.top, v.rival].map((z) => { const t = replay(v.race, z).total; return Number(clock(t, t)); });
    assert.ok(Math.abs(Math.abs(x - y) - Number(said[1])) <= 0.051, v.race.title);
  }
});

test("cautions explain the badges, temperature and missing evidence", () => {
  const v = at(small(run("A", {
    fixed_temperature: 1, badges: { native: false, lossy: "red", incomplete: { short: "unmeasured", prefill: { x: [8192] } } },
    metrics: { ...run("x").metrics, fidelity: { short_delta_nll: 0.07, long_32k_delta_nll: -0.01 } },
  })));
  const text = v.cautions.join(" ");
  assert.match(text, /Predictions drift.*\+0\.070/);
  assert.match(text, /Incomplete.*prompt predictions and cold reading speed/);
  assert.match(text, /temperature of 1\.0/);
});

test("clock policy and non-DGX hardware are visible on the row", () => {
  const v = at(small(run("A", { gpu_clock_capped: true, gpu_clock_limit_mhz: 2200, hardware_group: "1× HP ZGX Nano" })));
  assert.match(v.top.setup, /HP ZGX Nano/);
  assert.match(v.top.setup, /2,200 MHz cap/);
  assert.match(at(small(run("A", { gpu_clock_capped: false }))).top.setup, /uncapped GPU clock/i);
});

test("menus always land on a tested combination", () => {
  for (const { model, tier } of board.groups) for (const kind of ["sparks", "model", "use"]) {
    const options = menu(kind, board, { model, tier, use: "everything", run: null });
    assert.equal(options.filter((o) => o.current).length, 1);
    for (const o of options) assert.ok(view(board, o.state).top);
  }
});

test("facts cover both directions of better", () => {
  assert.ok(FACTS.some((f) => f.better === 1) && FACTS.some((f) => f.better === -1));
  const a = scored("A", 90, 100), b = scored("B", 80, 50);
  b.metrics = { ...b.metrics, prefill: { 32768: { cold_ttft_s: 2 } } };
  const facts = Object.fromEntries(at(small(a, b)).facts.map((f) => [f.label, f.winner]));
  assert.equal(facts["Writes code"], "top");
  assert.equal(facts["Reads a 32K prompt"], "rival");
});

/* Unchanged weights */

const exact = { badges: { native: true, lossy: null, incomplete: null }, checkpoint_use: "as_shipped" };
const quant = (model) => ({ ...exact, precision: { target: "reduced", kv: "bf16" }, appliance: { model } });
const label = (over) => at(small(run("A", over))).top.weights.label;

test("one plain line says whose weights an engine runs, and whether it changes them", () => {
  assert.equal(label(exact), "Original weights, unchanged");
  assert.equal(label(quant("nvidia/M-1-FP4-Local")), "nvidia FP4-Local quant, unchanged");
  assert.equal(label(quant("unsloth/M-1-GGUF (UD-Q4_K_XL MTP)")), "unsloth UD-Q4_K_XL quant, unchanged");
  assert.equal(label(quant("bartowski/M-1-GGUF (M-1-Q4_K_M, text)")), "bartowski Q4_K_M quant, unchanged");
  assert.equal(label(quant("a local folder")), "Quantized weights, unchanged");
  assert.equal(label({ checkpoint_use: "as_shipped", precision: { target: "native", kv: "fp8" } }), "Altered: FP8 KV cache");
  assert.equal(label({}), "Altered weights or math");
  assert.equal(label({ checkpoint_use: "unknown" }), "Weights not verified");
});

test("every unchanged quant on the real board is named from its receipt", () => {
  for (const r of data.runs) {
    const { weights } = board.byId.get(r.id);
    assert.equal(weights.unchanged, r.badges.native, r.id);
    if (r.badges.native && r.precision.target === "reduced") assert.match(weights.label, /^[\w.-]+ [\w.-]+ quant, unchanged$/, r.id);
  }
});

test("an altered pick offers the best unchanged engine and what it costs", () => {
  const b = small(scored("Fast", 90, 100), scored("Exact", 88.5, 75, exact), scored("Slower", 80, 60, exact));
  const { weights } = at(b);
  assert.match(weights.says, /alters/);
  assert.match(weights.offer, /scores 88\.5, 1\.5 points lower, and writes code 25% slower/);
  assert.equal(weights.action, "Run Exact instead");
  assert.deepEqual(weights.next, { model: "M-1", tier: 1, use: "everything", unchanged: true, run: "Fast" });
  const chosen = at(b, weights.next);
  assert.deepEqual([chosen.top.name, chosen.rival.name], ["Exact", "Fast"]);
  assert.deepEqual(chosen.rows.map((r) => r.engine.name), ["Exact", "Slower"]);
  assert.match(chosen.title, /2 unchanged engines/);
  assert.equal(chosen.weights.next.unchanged, false);
});

test("a mode stays in the name, because it changes what you run", () => {
  assert.equal(at(small(run("Engine 1.0 (Strict)"))).top.name, "Engine 1.0 (Strict)");
  assert.equal(at(small(run("Engine 1.0 (Native Rust, sm_121)"))).top.name, "Engine 1.0");
});

test("the cost follows the use", () => {
  const b = small(scored("Fast", 90, 100), scored("Exact", 95, 75, exact));
  assert.match(at(b, { use: "code" }).weights.offer, /writes code at 75 tokens a second, 25% slower/);
  const unmeasured = small(scored("Fast", 90, 100), scored("Exact", 95, null, exact));
  assert.match(at(unmeasured, { use: "code" }).weights.offer, /hasn’t been measured on this/);
});

test("an unchanged pick needs no second answer", () => {
  const { weights } = at(small(scored("Exact", 90, 100, exact), scored("Other", 80, 100)));
  assert.match(weights.says, /original weights, unchanged/);
  assert.equal(weights.next, null);
});

test("with no unchanged engine the page says so and keeps the normal ranking", () => {
  const v = at(small(scored("A", 90, 100), scored("B", 80, 100)), { unchanged: true });
  assert.match(v.weights.offer, /No engine here is verified as serving this model unchanged/);
  assert.equal(v.weights.next, null);
  assert.equal(v.rows.length, 2);
});

test("the only unchanged engine is not called the only engine", () => {
  const v = at(small(scored("Fast", 90, 100), scored("Exact", 80, 100, exact)), { unchanged: true });
  assert.match(v.reason, /only engine verified as serving this model unchanged/);
});

test("old native filters open the unchanged ranking", () => {
  for (const q of ["?fidelity=native", "?precision=lossless", "?fidelity=lossless", "?weights=unchanged", "?weights=unchanged&run=" + data.runs[0].id]) assert.equal(open(q).unchanged, true, q);
  assert.equal(open("?fidelity=red").unchanged, false);
});
