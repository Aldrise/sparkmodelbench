// SPDX-License-Identifier: AGPL-3.0-only
// Turns leaderboard.json into answers. No DOM here, so node can test it.

export const REPO = "https://github.com/Enntity/sparkmodelbench";

const has = (v) => v !== null && v !== undefined;
const fixed = (digits) => (v) => v.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
const one = fixed(1);
const whole = fixed(0);
const seconds = (v) => fixed(v < 1 ? 2 : 1)(v) + " s";
const signed = (v) => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(3);
const slug = (v) => String(v ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "");
const count = (n, noun) => `${n} ${noun}${n === 1 ? "" : "s"}`;
export const sparks = (n) => count(n, "Spark");
// Replay times. Two decimals under ten seconds, so a close race still shows a gap.
export const clock = (v, total) => v.toFixed(total < 10 ? 2 : 1);

// What someone wants the engine for. Each use ranks by one published measurement.
export const USES = {
  everything: { label: "everything", note: "SparkIndex: speed, accuracy and long context together", head: "SparkIndex, out of 100", value: (e) => e.index, show: one, max: 100 },
  code: { label: "writing code", note: "Fastest at streaming code", head: "Code, tokens per second", value: (e) => e.code, show: one, say: (e) => `Writes code at ${whole(e.code)} tokens a second` },
  documents: { label: "long documents", note: "Fastest at reading a 32K-token prompt", head: "32K prompt, tokens read per second", value: (e) => e.read, show: whole, say: (e) => `Reads a 32K-token prompt in ${seconds(e.wait32)}` },
  users: { label: "many users at once", note: "Most output across eight requests together", head: "8 requests, total tokens per second", value: (e) => e.eight, show: one, say: (e) => `Serves eight requests at ${whole(e.eight)} tokens a second combined` },
  answers: { label: "correct answers", note: "Best at tasks, long-context recall and prompt predictions", head: "Correctness and recall points, out of 41", value: (e) => e.correct, show: one, max: 41, say: (e) => `Earns ${one(e.correct)} of 41 correctness and recall points` },
};
const OLD_SORTS = { decode_code: "code", prefill_32k: "documents", c8_agg: "users", quality: "answers" };

// better: 1 when higher wins, -1 when lower wins, 0 when neither does.
export const FACTS = [
  { label: "SparkIndex", hint: "full score, out of 100", value: (e) => e.index, show: one, better: 1 },
  { label: "Writes code", hint: "tokens per second", value: (e) => e.code, show: one, better: 1 },
  { label: "Writes prose", hint: "tokens per second", value: (e) => e.prose, show: one, better: 1 },
  { label: "Reads a 32K prompt", hint: "cold prefill", value: (e) => e.wait32, show: seconds, better: -1 },
  { label: "Reads it again", hint: "cached replay", value: (e) => e.again, show: seconds, better: -1 },
  { label: "Eight requests at once", hint: "total tokens per second", value: (e) => e.eight, show: one, better: 1 },
  { label: "Four long requests", hint: "time to finish all four", value: (e) => e.four, show: seconds, better: -1 },
  { label: "Agent tasks passed", hint: "out of 12", value: (e) => e.tasks, show: String, better: 1 },
  { label: "Long-context lookups", hint: "correct, out of 24", value: (e) => e.lookups, show: String, better: 1 },
  { label: "Prompt NLL vs reference", hint: "full marks at +0.015 or less", value: (e) => e.nll, show: signed, better: 0 },
];

function clockPolicy(run) {
  if (run.gpu_clock_limit_mhz) return `${whole(run.gpu_clock_limit_mhz)} MHz cap`;
  return run.gpu_clock_capped === false ? "uncapped GPU clock" : "";
}

function toEngine(run) {
  const { decode, prefill, concurrency, c4, quality, needles, fidelity } = run.metrics;
  const s = run.composite.subscores;
  const deltas = [fidelity?.short_delta_nll, fidelity?.long_32k_delta_nll].filter(has);
  const receipts = `${REPO}/tree/main/leaderboard/runs/${encodeURIComponent(run.id)}`;
  const device = run.hardware_group.replace(/^\d+\s*[×x]\s*/i, "");
  return {
    id: run.id, model: run.model_family, tier: Number(run.tp_tier.match(/^tp(\d+)/)[1]),
    full: run.engine_display, variant: run.model_display, archived: run.is_current_best === false,
    setup: [run.precision_short, device === "DGX Spark" ? "" : device, clockPolicy(run)].filter(Boolean).join(" · "),
    source: run.source_url?.startsWith("https://") ? run.source_url : receipts, receipts,
    index: run.composite.total, exact: run.composite.total_exact,
    // Task speed is left out: this ranks being right, not being quick.
    correct: s.task_checks + s.decode_gates + s.needles + s.fidelity_short + s.fidelity_32k,
    code: decode?.code?.tokens_s, prose: decode?.prose?.tokens_s,
    wait8: prefill?.["8192"]?.cold_ttft_s, wait32: prefill?.["32768"]?.cold_ttft_s,
    read: prefill?.["32768"]?.cold_tokens_s, again: prefill?.["32768"]?.replay_ttft_s,
    eight: concurrency?.["8"]?.aggregate_tokens_s, stream: concurrency?.["8"]?.stream_tokens_s, streamWait: concurrency?.["8"]?.stream_ttft_s,
    four: c4?.median_wall_s, tasks: quality?.passed, lookups: needles?.passed,
    nll: deltas.length ? Math.max(...deltas) : null,
    badges: run.badges, temperature: run.fixed_temperature,
  };
}

// Short names, falling back to the full name, then the model variant, until each is unique.
function nameEngines(engines) {
  const options = [(e) => e.full.split(/ \(| · | \[/)[0], (e) => e.full, (e) => `${e.full}, ${e.variant}`, (e) => `${e.full}, ${e.id}`];
  for (const e of engines) e.name = options.map((f) => f(e)).find((name, i) => engines.filter((x) => options[i](x) === name).length === 1);
}

export function loadBoard(data) {
  const engines = data.runs.map(toEngine), groups = new Map();
  for (const e of engines) {
    if (e.archived) { e.name = `${e.full} (archived)`; continue; }
    const key = `${e.model}/${e.tier}`;
    if (!groups.has(key)) groups.set(key, { model: e.model, tier: e.tier, engines: [] });
    groups.get(key).engines.push(e);
  }
  for (const g of groups.values()) nameEngines(g.engines);
  return {
    byId: new Map(engines.map((e) => [e.id, e])),
    groups: [...groups.values()].sort((a, b) => b.engines.length - a.engines.length || a.model.localeCompare(b.model)),
    updated: data.runs.reduce((last, r) => (r.date > last ? r.date : last), ""),
  };
}

// Groups are sorted by size, so the first match is the most tested one.
function nearest(board, model, tier) {
  const { groups } = board;
  return groups.find((g) => g.model === model && g.tier === tier) || groups.find((g) => g.model === model) || groups.find((g) => g.tier === tier) || groups[0];
}

function ranked(engines, use) {
  const value = (e) => USES[use].value(e) ?? -1;
  return [...engines].sort((a, b) => value(b) - value(a) || b.exact - a.exact);
}

/* Links. Older pages used the same ?model=, ?tier= and ?run= names. */

const best = (engines) => ranked(engines, "everything")[0];

function findModel(board, text) {
  const want = slug(text), models = [...new Set(board.groups.map((g) => g.model))];
  if (!want) return {};
  const model = models.find((m) => slug(m) === want) || models.find((m) => slug(m).startsWith(want)) || models.find((m) => slug(m).includes(want));
  if (model) return { model };
  const variant = best([...board.byId.values()].filter((e) => !e.archived && slug(e.variant).includes(want)));
  return variant ? { model: variant.model, tier: variant.tier, run: variant.id } : {};
}

export function readLink(search, board) {
  const params = new URLSearchParams(search);
  const get = (...names) => names.map((n) => params.get(n)?.trim()).find(Boolean) || "";
  const asked = get("for"), sort = get("sort");
  const use = Object.hasOwn(USES, asked) ? asked : Object.hasOwn(OLD_SORTS, sort) ? OLD_SORTS[sort] : "everything";

  const id = get("run").toLowerCase(), exact = id && [...board.byId.values()].find((e) => e.id.toLowerCase() === id);
  if (exact) return { model: exact.model, tier: exact.tier, use, run: exact.id };

  const query = get("q", "search"), named = get("model", "family");
  let found = findModel(board, named || query);
  const tier = Number(get("tier").match(/^tp=?(\d+)/i)?.[1]) || found.tier;
  if (query && !found.run && (named || !found.model)) {
    const hits = [...board.byId.values()].filter((e) => !e.archived && slug(e.full).includes(slug(query)) && slug(query)
      && (!found.model || e.model === found.model) && (!tier || e.tier === tier));
    const hit = best(hits);
    if (hit) return { model: hit.model, tier: hit.tier, use, run: hit.id };
  }
  const group = nearest(board, found.model, tier);
  return { model: group.model, tier: group.tier, use, run: found.run && group.tier === found.tier ? found.run : null };
}

export function writeLink({ model, tier, use, run }) {
  const params = new URLSearchParams({ model, tier: "tp" + tier });
  if (use !== "everything") params.set("for", use);
  if (run) params.set("run", run);
  return "?" + params;
}

/* The race: a replay built from each engine's measured waits and speeds. */

function race(use, top, rival) {
  const each = rival ? "Each" : "It", both = rival ? [top, rival] : [top];
  if (use === "users") return { tokens: 256, wait: "streamWait", rate: "stream", note: "One of eight requests sent together, writing 256 tokens of code." };
  const setup = { tokens: use === "documents" ? 100 : 400, wait: null, rate: "code" };
  if (use === "code") return { ...setup, note: `${each} writes 400 tokens of code.` };
  const [wait, prompt] = use === "documents" ? ["wait32", "32K"] : ["wait8", "8K"];
  const missing = both.find((e) => !has(e[wait]));
  if (missing) return { ...setup, note: `${each} writes ${setup.tokens} tokens of code. Prompt reading is left out because it was not measured for ${missing.name}.` };
  return { ...setup, wait, prompt, note: `${each} reads ${prompt === "8K" ? "an" : "a"} ${prompt}-token prompt, then writes ${setup.tokens} tokens of code.` };
}

export function replay(r, engine) {
  const rate = engine[r.rate], wait = (r.wait && engine[r.wait]) || 0;
  return rate ? { rate, wait, total: wait + r.tokens / rate } : null;
}

function raceTitle(r, top, rival) {
  const [x, y] = [top, rival].map((e) => e && replay(r, e)?.total);
  if (!x || !y) return "Watch it run";
  const gap = Number(clock(y, y)) - Number(clock(x, x));
  if (Math.abs(gap) < 0.005) return "A dead heat";
  return `${(gap > 0 ? top : rival).name} finishes ${clock(Math.abs(gap), Math.max(x, y))} s sooner`;
}

/* The answer. */

function reasonFor(use, list, tier) {
  const [top, next] = list, { value, show, say } = USES[use];
  if (!next) return `It’s the only engine tested for this model on ${sparks(tier)} so far, scoring ${one(top.index)} out of 100.`;
  if (use === "everything") {
    const near = list.filter((e) => e !== top && top.index - e.index < 1.05).length;
    return near
      ? `It scores ${one(top.index)} out of 100, but it’s close: ${near === 1 ? `${next.name} is` : `${near} others are`} within a point. Pick a use above to separate them.`
      : `It scores ${one(top.index)} out of 100, ${one(top.index - next.index)} points ahead of ${next.name}.`;
  }
  const mine = value(top), theirs = value(next);
  if (!has(mine)) return "No engine has been measured on this yet, so this is the highest full score.";
  const percent = has(theirs) ? Math.round((mine / theirs - 1) * 100) : null;
  const lead = percent === null ? "the only engine measured on this"
    : show(mine) === show(theirs) || (use !== "answers" && percent < 1) ? `level with ${next.name}`
    : use === "answers" ? `ahead of ${next.name}` : `${percent}% faster than ${next.name}`;
  const place = 1 + list.filter((e) => e.index > top.index).length;
  const overall = place === 1 ? "" : ` On the full score it places ${place} of ${list.length}, behind ${best(list).name}.`;
  return `${say(top)}, ${lead}.${overall}`;
}

function cautionsFor(e) {
  const { lossy, incomplete } = e.badges, out = [];
  if (lossy) out.push(`Lossy: it finds a fixed text harder to predict than the reference, by ${signed(e.nll)} NLL.`);
  if (incomplete) {
    const gaps = [incomplete.short || incomplete.long_32k ? "prompt predictions" : "", incomplete.prefill ? "cold reading speed" : ""].filter(Boolean);
    out.push(`Incomplete: not every check of its ${gaps.join(" and ")} could be verified.`);
  }
  if (has(e.temperature)) out.push(`Its server uses a fixed temperature of ${one(e.temperature)}, where the tests ask for 0.`);
  return out;
}

const badgeWords = (e) => [
  e.badges.native && "Native", e.badges.lossy && "Lossy", e.badges.incomplete && "Incomplete", has(e.temperature) && `Temp ${one(e.temperature)}`,
].filter(Boolean).join(", ");

export function view(board, { model, tier, use, run }) {
  const { value, show, max, head, label } = USES[use];
  const list = ranked(nearest(board, model, tier).engines, use), top = list[0];
  const chosen = board.byId.get(run);
  const rival = (chosen && chosen !== top && chosen.model === top.model && chosen.tier === top.tier && chosen) || list[1] || null;
  const setup = race(use, top, rival);
  const shown = list.map((e) => (has(value(e)) ? show(value(e)) : null));
  const numbers = shown.map((s) => (s === null ? null : Number(s.replace(/,/g, ""))));
  const most = max || Math.max(...numbers);
  return {
    top, rival, reason: reasonFor(use, list, tier), cautions: cautionsFor(top),
    race: { ...setup, title: raceTitle(setup, top, rival) },
    facts: FACTS.map((f) => {
      const [a, b] = [top, rival].map((e) => (e ? f.value(e) : null));
      const [top_, rival_] = [a, b].map((v) => (has(v) ? f.show(v) : "Not measured"));
      const gap = has(a) && has(b) && top_ !== rival_ ? (a - b) * f.better : 0;
      return { label: f.label, hint: f.hint, top: top_, rival: rival ? rival_ : "", winner: gap > 0 ? "top" : gap < 0 ? "rival" : "" };
    }),
    title: list.length === 1 ? "The one engine tested" : `All ${list.length} engines, ranked for ${label}`, head,
    rows: list.map((engine, i) => ({
      engine, badges: badgeWords(engine), value: shown[i] ?? "–", share: numbers[i] === null ? 0 : numbers[i] / most,
      place: numbers[i] === null || list.length === 1 ? "–" : 1 + numbers.filter((n) => n !== null && n > numbers[i]).length,
      cells: FACTS.map((f) => (has(f.value(engine)) ? f.show(f.value(engine)) : "–")),
    })),
  };
}

export function menu(kind, board, state) {
  const option = (label, note, current, units, next) => ({ label, note, current, units, state: { ...state, run: null, ...next } });
  const tested = (g) => `${count(g.engines.length, "engine")} tested`;
  if (kind === "use") return Object.entries(USES).map(([use, u]) => option(u.label[0].toUpperCase() + u.label.slice(1), u.note, use === state.use, 0, { use }));
  if (kind === "sparks") return [...new Set(board.groups.map((g) => g.tier))].sort().map((tier) => {
    const g = board.groups.find((x) => x.model === state.model && x.tier === tier) || nearest(board, null, tier);
    return option(sparks(tier), g.model === state.model ? `${tested(g)} with ${g.model}` : `${state.model} isn’t tested here. Shows ${g.model}`, tier === state.tier, tier, { tier, model: g.model });
  });
  const groups = [...new Set(board.groups.map((g) => g.model))].map((model) => nearest(board, model, state.tier));
  const here = (g) => g.tier === state.tier;
  return groups.sort((a, b) => here(b) - here(a) || b.engines.length - a.engines.length)
    .map((g) => option(g.model, tested(g) + (here(g) ? "" : ` on ${sparks(g.tier)}`), g.model === state.model, here(g) ? 0 : g.tier, { model: g.model, tier: g.tier }));
}
