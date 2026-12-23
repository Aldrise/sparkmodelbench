// SPDX-License-Identifier: AGPL-3.0-only
// Turns leaderboard.json into answers. No DOM here, so node can test it.

export const REPO = "https://github.com/Enntity/sparkmodelbench";

const has = (v) => v !== null && v !== undefined;
const fixed = (digits) => (v) => v.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
const one = fixed(1);
const whole = fixed(0);
const seconds = (v) => fixed(v < 1 ? 2 : 1)(v) + " s";
const signed = (v) => (Math.abs(v) < 0.0005 ? "" : v > 0 ? "+" : "−") + Math.abs(v).toFixed(3);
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
  { label: "Weights", hint: "as released, or altered", value: (e) => e.weights.label, show: String, better: 0, words: true },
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

// The receipt names the exact checkpoint: "unsloth/Model-GGUF (UD-Q4_K_XL)" is the unsloth UD-Q4_K_XL quant.
function quantName(run) {
  const [, org, repo, file] = /^([\w.-]+)\/([\w.-]+)(?: \(([\w.-]+))?/.exec(run.appliance.model) || [];
  if (!org) return null;
  const model = [run.model_display, run.model_family].find((m) => (file || repo).toLowerCase().startsWith(m.toLowerCase() + "-"));
  return `${org} ${(file || repo).slice(model ? model.length + 1 : 0)}`;
}

// Two questions in one line: whose weights are these, and does the engine run them unchanged?
function servedWeights(run) {
  const { target, kv } = run.precision;
  if (run.badges.native) {
    const name = quantName(run);
    const what = target === "native" ? "original weights" : name ? `${name} quant` : "quantized weights";
    return { unchanged: true, what, label: `${what.startsWith("original") || !name ? what[0].toUpperCase() + what.slice(1) : what}, unchanged`, says: `It serves the ${what}, unchanged.` };
  }
  if (run.checkpoint_use === "modified") return { unchanged: false, label: "Altered weights or math", says: "It alters the weights or how they’re computed." };
  if (run.checkpoint_use === "as_shipped" && kv !== "unknown") {
    const format = kv === "other-reduced" ? "" : kv.toUpperCase();
    return { unchanged: false, label: `Altered: ${format || "reduced"} KV cache`, says: `It keeps the weights but compresses its KV cache${format && ` to ${format}`}.` };
  }
  return { unchanged: false, label: "Weights not verified", says: "It isn’t verified as serving the weights unchanged." };
}

// The measured round behind the published median, if it recorded when all four requests began writing.
function fourRound(c4) {
  const round = c4?.rounds.find((r) => r.round !== "warmup" && r.wall_s === c4.median_wall_s);
  return round?.ttfts_s.length === 4 && round.ttfts_s.every(has) ? round : null;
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
    wait32: prefill?.["32768"]?.cold_ttft_s,
    read: prefill?.["32768"]?.cold_tokens_s, again: prefill?.["32768"]?.replay_ttft_s,
    eight: concurrency?.["8"]?.aggregate_tokens_s, stream: concurrency?.["8"]?.stream_tokens_s, streamWait: concurrency?.["8"]?.stream_ttft_s,
    four: c4?.median_wall_s, fourRound: fourRound(c4), tasks: quality?.passed, lookups: needles?.passed,
    nll: deltas.length ? Math.max(...deltas) : null,
    weights: servedWeights(run), badges: run.badges, temperature: run.fixed_temperature,
  };
}

// Short names keep a one-word mode such as (Strict), because it changes what you run. Then falling back to the full name, then the model variant, until each is unique.
function nameEngines(engines) {
  const options = [(e) => /^[^(·[]+ \([A-Z][a-z]+\)/.exec(e.full)?.[0] || e.full.split(/ \(| · | \[/)[0], (e) => e.full, (e) => `${e.full}, ${e.variant}`, (e) => `${e.full}, ${e.id}`];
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

  // Older pages called this precision=native or precision=lossless.
  const unchanged = ["unchanged", "native", "lossless"].includes(get("weights", "precision", "fidelity").toLowerCase());

  const left = board.byId.has(get("left")) ? get("left") : null;
  const id = get("run").toLowerCase(), exact = id && [...board.byId.values()].find((e) => e.id.toLowerCase() === id);
  if (exact) return { model: exact.model, tier: exact.tier, use, unchanged, run: exact.id, left };

  const query = get("q", "search"), named = get("model", "family");
  let found = findModel(board, named || query);
  const tier = Number(get("tier").match(/^tp=?(\d+)/i)?.[1]) || found.tier;
  if (query && !found.run && (named || !found.model)) {
    const hits = [...board.byId.values()].filter((e) => !e.archived && slug(e.full).includes(slug(query)) && slug(query)
      && (!found.model || e.model === found.model) && (!tier || e.tier === tier));
    const hit = best(hits);
    if (hit) return { model: hit.model, tier: hit.tier, use, unchanged, run: hit.id, left };
  }
  const group = nearest(board, found.model, tier);
  return { model: group.model, tier: group.tier, use, unchanged, run: found.run && group.tier === found.tier ? found.run : null, left };
}

export function writeLink({ model, tier, use, unchanged, run, left }) {
  const params = new URLSearchParams({ model, tier: "tp" + tier });
  if (use !== "everything") params.set("for", use);
  if (unchanged) params.set("weights", "unchanged");
  if (run) params.set("run", run);
  if (left) params.set("left", left);
  return "?" + params;
}

/* The races: replays built from measured waits, speeds and finish times. */

const LONGEST = 15; // seconds on screen before a race plays faster

function firstRace(use, left, rival) {
  const each = rival ? "Each" : "It", name = "One request";
  const single = (wait, rate, tokens) => (e) => (e[rate] ? { total: (e[wait] || 0) + tokens / e[rate], streams: [{ arrive: 0, first: e[wait] || 0, rate: e[rate] }] } : null);
  if (use === "users") return { name: "Eight short requests", tokens: 256, run: single("streamWait", "stream", 256), note: "One of eight requests sent together, writing 256 tokens of code." };
  const tokens = use === "documents" ? 100 : 400, writes = `writes ${tokens} tokens of code.`;
  if (use === "code") return { name, tokens, run: single(null, "code", tokens), note: `${each} ${writes}` };
  const missing = [left, rival].find((e) => e && !has(e.wait32));
  if (missing) return { name, tokens, run: single(null, "code", tokens), note: `${each} ${writes} Prompt reading is left out because it was not measured for ${missing.name}.` };
  return { name, tokens, prompt: "32K", run: single("wait32", "code", tokens), note: `${each} reads a 32K-token prompt, then ${writes} Reading and writing speeds come from separate tests.` };
}

// Receipts give each request's first token and when the last request finished. One even pace joins them.
const FOUR = {
  name: "Four at once", tokens: 400, prompt: "16K",
  note: "Four prompts of about 16K tokens arrive a second apart, each writing up to 400 tokens. Starts and finishes are measured, the pace between is averaged.",
  run({ fourRound: round }) {
    if (!round) return null;
    const starts = round.ttfts_s.map((wait, i) => i + wait), rate = 400 / (round.wall_s - Math.max(...starts));
    return { total: round.wall_s, streams: starts.map((first, i) => ({ arrive: i, first, rate })) };
  },
};

export const written = (race, { first, rate }, t) => Math.min(race.tokens, Math.floor(Math.max(0, t - first) * rate + 1e-6));

function raceTitle([x, y], left, rival) {
  if (!x || !y) return "Watch it run";
  const gap = Number(clock(y.total, y.total)) - Number(clock(x.total, x.total));
  if (Math.abs(gap) < 0.005) return "A dead heat";
  return `${(gap > 0 ? left : rival).name} finishes ${clock(Math.abs(gap), Math.max(x.total, y.total))} s sooner`;
}

function races(use, left, rival) {
  return [firstRace(use, left, rival), FOUR].map(({ run, note, ...race }) => {
    const runs = [left, rival].filter(Boolean).map(run);
    const speed = Math.max(1, Math.ceil(Math.max(0, ...runs.map((r) => r?.total || 0)) / LONGEST));
    return { ...race, runs, speed, title: raceTitle(runs, left, rival), note: `${note} ${speed === 1 ? "Replayed in real time." : `Replayed at ${speed}× speed.`}` };
  });
}

/* The answer. */

function reasonFor(use, list, tier, unchanged) {
  const [top, next] = list, { value, show, say } = USES[use];
  if (!next) return `It’s the only engine ${unchanged ? "verified as serving this model unchanged" : "tested for this model"} on ${sparks(tier)} so far, scoring ${one(top.index)} out of 100.`;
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
  const overall = place === 1 ? "" : ` On the full score it places ${place} of ${list.length}${unchanged ? " unchanged engines" : ""}, behind ${best(list).name}.`;
  return `${say(top)}, ${lead}.${overall}`;
}

// What the unchanged engine gives up against the overall pick, in terms of the chosen use.
function costOf(use, top, alt) {
  const slower = (a, b) => {
    const percent = Math.round((1 - b / a) * 100);
    return percent >= 1 ? `${percent}% slower` : percent <= -1 ? `${-percent}% faster` : "at the same speed";
  };
  const points = (a, b) => { const gap = Number(one(a)) - Number(one(b)); return gap > 0 ? `${one(gap)} points lower` : "level with the pick above"; };
  if (use === "everything") {
    const code = has(top.code) && has(alt.code) ? `, and writes code ${slower(top.code, alt.code)}` : "";
    return `${alt.name} scores ${one(alt.index)}, ${points(top.index, alt.index)}${code}.`;
  }
  const { value, say } = USES[use], [a, b] = [top, alt].map(value);
  if (!has(b)) return `${alt.name} hasn’t been measured on this, but scores ${one(alt.index)} out of 100.`;
  const said = say(alt);
  return `${alt.name} ${said[0].toLowerCase()}${said.slice(1)}, ${use === "answers" ? points(a, b) : slower(a, b)}.`;
}

function weightsFor(state, everyone, top, unchanged) {
  const says = top.weights.says, change = (next) => ({ ...state, run: null, left: null, ...next });
  if (unchanged) {
    const overall = everyone[0];
    return { says, offer: overall === top ? "It’s the top pick either way." : `Only unchanged engines are ranked here. With altered engines included, ${overall.name} comes first.`, action: "Include altered engines", next: change({ unchanged: false }) };
  }
  if (top.weights.unchanged) return { says, offer: "", action: "", next: null };
  const alt = everyone.find((e) => e.weights.unchanged);
  if (!alt) return { says, offer: "No engine here is verified as serving this model unchanged.", action: "", next: null };
  return { says, offer: `Want them unchanged? ${costOf(state.use, top, alt)} It serves the ${alt.weights.what}.`, action: `Run ${alt.name} instead`, next: change({ unchanged: true, run: top.id }) };
}

function cautionsFor(e) {
  const { lossy, incomplete } = e.badges, out = [];
  if (lossy) out.push(`Predictions drift: it finds a fixed text harder to predict than the reference, by ${signed(e.nll)} NLL.`);
  if (incomplete) {
    const gaps = [incomplete.short || incomplete.long_32k ? "prompt predictions" : "", incomplete.prefill ? "cold reading speed" : ""].filter(Boolean);
    out.push(`Incomplete: not every check of its ${gaps.join(" and ")} could be verified.`);
  }
  if (has(e.temperature)) out.push(`Its server uses a fixed temperature of ${one(e.temperature)}, where the tests ask for 0.`);
  return out;
}

const badgeWords = (e) => [
  e.badges.lossy && "Predictions drift", e.badges.incomplete && "Incomplete", has(e.temperature) && `Temp ${one(e.temperature)}`,
].filter(Boolean).join(", ");

export function view(board, state) {
  const { model, tier, use } = state, { value, show, max, head, label } = USES[use];
  const everyone = ranked(nearest(board, model, tier).engines, use), exact = everyone.filter((e) => e.weights.unchanged);
  const unchanged = state.unchanged && exact.length > 0, list = unchanged ? exact : everyone, top = list[0];
  const chosen = (id) => { const e = board.byId.get(id); return e?.model === top.model && e.tier === top.tier ? e : null; };
  const left = chosen(state.left) || top, other = (e) => e && e !== left;
  const rival = [chosen(state.run), ...list, ...everyone].find(other) || null;
  const shown = list.map((e) => (has(value(e)) ? show(value(e)) : null));
  const numbers = shown.map((s) => (s === null ? null : Number(s.replace(/,/g, ""))));
  const most = max || Math.max(...numbers);
  return {
    top, left, rival, reason: reasonFor(use, list, tier, unchanged), weights: weightsFor(state, everyone, top, unchanged), cautions: cautionsFor(top),
    races: races(use, left, rival),
    facts: FACTS.map((f) => {
      const [a, b] = [left, rival].map((e) => (e ? f.value(e) : null));
      const [top_, rival_] = [a, b].map((v) => (has(v) ? f.show(v) : "Not measured"));
      const gap = has(a) && has(b) && top_ !== rival_ ? (a - b) * f.better : 0;
      const share = (mine, theirs) => (gap && mine >= 0 && theirs >= 0 ? Math.min(1, f.better > 0 ? mine / theirs : theirs / mine) : 1);
      const shares = f.better && has(a) && (has(b) || !rival) ? { top: share(a, b), rival: rival ? share(b, a) : 0 } : null;
      return { label: f.label, hint: f.hint, words: f.words, top: top_, rival: rival ? rival_ : "", shares, winner: gap > 0 ? "top" : gap < 0 ? "rival" : "" };
    }),
    title: list.length === 1 ? `The one ${unchanged ? "unchanged engine" : "engine tested"}` : `${unchanged ? `${list.length} unchanged` : `All ${list.length}`} engines, ranked for ${label}`, head,
    rows: list.map((engine, i) => ({
      engine, badges: badgeWords(engine), value: shown[i] ?? "–", share: numbers[i] === null ? 0 : numbers[i] / most,
      place: numbers[i] === null || list.length === 1 ? "–" : 1 + numbers.filter((n) => n !== null && n > numbers[i]).length,
      cells: FACTS.filter((f) => !f.words).map((f) => (has(f.value(engine)) ? f.show(f.value(engine)) : "–")),
    })),
  };
}

export function menu(kind, board, state) {
  const option = (label, note, current, units, next) => ({ label, note, current, units, state: { ...state, run: null, left: null, ...next } });
  const tested = (g) => `${count(g.engines.length, "engine")} tested`;
  if (kind === "use") return Object.entries(USES).map(([use, u]) => option(u.label[0].toUpperCase() + u.label.slice(1), u.note, use === state.use, 0, { use }));
  if (kind === "sparks") return [...new Set(board.groups.map((g) => g.tier))].sort().map((tier) => {
    const g = board.groups.find((x) => x.model === state.model && x.tier === tier) || nearest(board, null, tier);
    return option(sparks(tier), g.model === state.model ? `${tested(g)} with ${g.model}` : `${state.model} isn’t tested here. Shows ${g.model}`, tier === state.tier, tier, { tier, model: g.model });
  });
  if (kind === "left" || kind === "rival") {
    const { top, left, rival } = view(board, state), { value, show } = USES[state.use], mine = kind === "left" ? left : rival, theirs = kind === "left" ? rival : left;
    const entries = ranked(nearest(board, state.model, state.tier).engines, state.use);
    return [...(entries.includes(mine) ? [] : [mine]), ...entries].map((e) => {
      const pair = [e, e === theirs ? mine : theirs], [l, r] = kind === "left" ? pair : pair.reverse();
      return option(e.name, `${has(value(e)) ? show(value(e)) : "Not measured"} · ${e.weights.label}`, e === mine, 0, { left: l === top ? null : l.id, run: r?.id ?? null });
    });
  }
  const groups = [...new Set(board.groups.map((g) => g.model))].map((model) => nearest(board, model, state.tier));
  const here = (g) => g.tier === state.tier;
  return groups.sort((a, b) => here(b) - here(a) || b.engines.length - a.engines.length)
    .map((g) => option(g.model, tested(g) + (here(g) ? "" : ` on ${sparks(g.tier)}`), g.model === state.model, here(g) ? 0 : g.tier, { model: g.model, tier: g.tier }));
}
