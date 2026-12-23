// SPDX-License-Identifier: AGPL-3.0-only
// The leaderboard view: every engine in one table per model and number of Sparks. No DOM here, so node can test it.
import { badgeWords, cautionsFor, has, one, seconds, signed, slug, sparks, whole } from "./picks.mjs?v=4";

// The keys are the sort names older links use. lower: smaller is better. mark: the table marks its best.
export const COLUMNS = [
  { key: "composite", about: "Full score: speed, accuracy and long context together", label: "SparkIndex", unit: "of 100", mark: true, value: (e) => e.exact, show: (e) => one(e.index) },
  { key: "quality", about: "Agent tasks passed", label: "Tasks", unit: "passed", value: (e) => part(e.tasks, e.tasksOf), show: (e) => `${e.tasks}/${e.tasksOf}` },
  { key: "needles", about: "Facts found in 16K to 128K of context", label: "Lookups", unit: "correct", value: (e) => part(e.lookups, e.lookupsOf), show: (e) => `${e.lookups}/${e.lookupsOf}` },
  { key: "fidelity_nll", about: "How much harder it finds a fixed text to predict than the reference does. Full marks at +0.015 or less", label: "NLL", unit: "vs reference", lower: true, value: (e) => e.nll, show: (e) => signed(e.nll) },
  { key: "c4_wall", about: "Time to finish four 16K prompts that arrive a second apart", label: "4 at once", unit: "seconds", lower: true, mark: true, value: (e) => e.four, show: (e) => seconds(e.four) + (e.cutShort ? "*" : "") },
  { key: "decode_code", about: "Writing code for one person", label: "Code", unit: "tok/s", mark: true, bar: true, value: (e) => e.code, show: (e) => one(e.code) },
  { key: "decode_prose", about: "Writing prose for one person", label: "Prose", unit: "tok/s", mark: true, bar: true, value: (e) => e.prose, show: (e) => one(e.prose) },
  { key: "decode_structured", about: "Writing structured output for one person", label: "Structured", unit: "tok/s", mark: true, bar: true, value: (e) => e.structured, show: (e) => one(e.structured) },
  { key: "prefill_32k", about: "Reading a new 32K-token prompt", label: "Reads 32K", unit: "tok/s", mark: true, bar: true, value: (e) => e.read, show: (e) => whole(e.read) },
  { key: "replay_32k", about: "Wait for the first token when the same 32K prompt is sent again", label: "Replay", unit: "seconds", lower: true, mark: true, value: (e) => e.again, show: (e) => seconds(e.again) },
  { key: "c8_agg", about: "Eight short requests together, combined", label: "8 at once", unit: "total tok/s", mark: true, bar: true, value: (e) => e.eight, show: (e) => one(e.eight) },
];
const PILLARS = [["quality", "Agent tasks", 25], ["fidelity", "Lookups and predictions", 20], ["c4", "Four long requests", 20], ["prefill", "Reading prompts", 15], ["decode", "Writing", 12], ["concurrency", "Many requests", 8]];

const part = (n, of) => (of ? n / of : null);

/* Links. Every link shared from the original page keeps working, and opens here. */

const OLD_NAMES = ["model", "family", "tier", "run", "q", "search", "sort", "history", "hardware", "precision", "fidelity", "chart", "charts"];
const OLD_FILTERS = { lossy: "drift", yellow: "drift", red: "drift", incomplete: "incomplete", "fixed-temp": "temp" };

// Links to the pick always name a tier such as tp4. The original page wrote tp4-512gb or left it out.
export function opensBoard(search) {
  const params = new URLSearchParams(search);
  return params.get("view") === "leaderboard" || (!/^tp\d$/.test(params.get("tier")) && OLD_NAMES.some((name) => params.has(name)));
}

// A model's name or part of it. A variant such as LingSante, or a family such as Qwen, becomes a search.
function findModel(board, text) {
  const want = slug(text), models = board.groups.map((g) => g.model), only = (test) => { const hits = new Set(models.filter(test)); return hits.size === 1 ? [...hits][0] : null; };
  if (!want) return {};
  const model = only((m) => slug(m) === want) || only((m) => slug(m).startsWith(want)) || only((m) => slug(m).includes(want));
  if (model || models.some((m) => slug(m).includes(want))) return model ? { model } : { q: text };
  return { model: [...board.byId.values()].find((e) => e.variant !== e.model && slug(e.variant).includes(want))?.model, q: text };
}

export function readBoard(search, board) {
  const params = new URLSearchParams(search);
  const get = (...names) => names.map((n) => params.get(n)?.trim()).find(Boolean) || "";
  const id = get("run").toLowerCase(), run = id && [...board.byId.values()].find((e) => e.id.toLowerCase() === id);
  // The original page's run links named only the run, so they open its table. This view's own links say what to show.
  const alone = params.has("view") ? null : run, named = alone || findModel(board, get("model", "family")), model = named.model || null;
  const tier = alone ? alone.tier : Number(get("tier").match(/^tp=?(\d)/i)?.[1]) || null;
  const column = COLUMNS.find((c) => c.key === get("sort")), sort = column || get("sort") === "engine" ? get("sort") : "composite";
  const filter = get("weights", "precision", "fidelity").toLowerCase();
  return {
    model, tier: board.groups.some((g) => g.tier === tier && (!model || g.model === model)) ? tier : null,
    sort, reverse: get("dir") === (lowFirst(sort) ? "desc" : "asc"),
    q: get("q", "search") || named.q || get("hardware") || (Object.hasOwn(OLD_FILTERS, filter) ? OLD_FILTERS[filter] : ""),
    unchanged: ["unchanged", "native", "lossless"].includes(filter),
    older: Boolean(run?.archived) || ["1", "true", "all"].includes(get("history")), run: run?.id || null,
  };
}

const lowFirst = (sort) => sort === "engine" || COLUMNS.find((c) => c.key === sort).lower === true;

export function writeBoard({ model, tier, sort, reverse, q, unchanged, older, run }) {
  const params = new URLSearchParams({ view: "leaderboard" });
  if (tier) params.set("tier", "tp" + tier);
  if (model) params.set("model", model);
  if (sort !== "composite" || reverse) params.set("sort", sort);
  if (reverse) params.set("dir", lowFirst(sort) ? "desc" : "asc");
  if (q) params.set("q", q);
  if (unchanged) params.set("weights", "unchanged");
  if (older) params.set("history", "1");
  if (run) params.set("run", run);
  return "?" + params;
}

/* The tables */

function sorted(engines, { sort, reverse }) {
  const flip = (reverse ? -1 : 1) * (lowFirst(sort) ? 1 : -1);
  if (sort === "engine") return [...engines].sort((a, b) => flip * a.name.localeCompare(b.name, "en", { numeric: true }));
  const { value } = COLUMNS.find((c) => c.key === sort);
  return [...engines].sort((a, b) => has(value(b)) - has(value(a)) || (has(value(a)) && flip * (value(a) - value(b))) || b.exact - a.exact);
}

function toSection({ model, tier, engines: ranked }, engines, state) {
  const measured = COLUMNS.map((c) => engines.map(c.value).filter(has));
  return {
    model, tier, state: { ...state, model, tier, run: null },
    rows: sorted(engines, state).map((engine) => ({
      engine, place: engine.archived ? "–" : 1 + ranked.filter((e) => e.index > engine.index).length,
      note: [engine.variant === model ? "" : engine.variant, badgeWords(engine)].filter(Boolean).join(" · "),
      cells: COLUMNS.map((c, i) => {
        const value = c.value(engine);
        if (!has(value)) return { text: "–", best: false };
        const best = (c.lower ? Math.min : Math.max)(...measured[i]);
        return { text: c.show(engine), best: Boolean(c.mark) && engines.length > 1 && value === best, ...(c.bar && { share: value / best }) };
      }),
    })),
  };
}

export function boardView(board, state) {
  const { model, tier, q, unchanged, older } = state;
  const listed = [...board.byId.values()].filter((e) => older || !e.archived), words = q.toLowerCase().split(/\s+/);
  const found = listed.filter((e) => (!unchanged || e.weights.unchanged) && words.every((w) => (w === "capped" ? e.words.includes("mhz cap") : e.words.includes(w))));
  const within = (engines, m, t) => engines.filter((e) => (!m || e.model === m) && (!t || e.tier === t));
  const tab = (label, m, t, current) => ({ label, current, count: within(found, m, t).length, state: { ...state, model: m, tier: t, run: null } });
  const tiers = [...new Set(board.groups.map((g) => g.tier))].sort(), models = [...new Set(board.groups.map((g) => g.model))].sort((a, b) => a.localeCompare(b));
  return {
    // Choosing a tier the model isn't tested on shows every model there, rather than nothing.
    tiers: [tab("All", model, null, !tier), ...tiers.map((t) => tab(sparks(t), within(listed, model, t).length ? model : null, t, t === tier))],
    models: [tab("All models", null, tier, !model), ...models.filter((m) => m === model || within(listed, m, tier).length).map((m) => tab(m, m, tier, m === model))],
    older: { count: within([...board.byId.values()].filter((e) => e.archived), model, tier).length, state: { ...state, older: !older, run: null } },
    sections: models.flatMap((m) => tiers.map((t) => ({ group: board.groups.find((g) => g.model === m && g.tier === t), engines: within(within(found, model, tier), m, t) })))
      .filter(({ engines }) => engines.length).map(({ group, engines }) => toSection(group, engines, state)),
  };
}

// What opens under a row.
export function details(board, e) {
  const versions = [...board.byId.values()].filter((x) => x.package === e.package && x.model === e.model && x.tier === e.tier);
  return {
    points: PILLARS.map(([key, label, max]) => ({ label, max, points: one(e.pillars[key]), share: e.pillars[key] / max })),
    setup: [e.full, e.variant === e.model ? "" : e.variant, e.setup, e.context ? `${whole(e.context)} token context` : ""].filter(Boolean),
    cautions: [...cautionsFor(e), ...(e.cutShort ? ["* In the four-request test, some replies ended without a complete visible answer."] : [])],
    notes: [e.detail, e.notes].filter(Boolean),
    versions: versions.length > 1 ? versions.sort((a, b) => Boolean(a.archived) - Boolean(b.archived) || b.date.localeCompare(a.date)).map((v) => ({ id: v.id, date: v.date, name: v.full, score: one(v.index), current: !v.archived })) : [],
  };
}
