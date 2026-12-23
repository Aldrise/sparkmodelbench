// SPDX-License-Identifier: AGPL-3.0-only
import { USES, clock, loadBoard, menu, readLink, sparks, view, writeLink, written } from "./picks.mjs?v=3";
import { drawWall } from "./wall.mjs?v=1";

const ROW_LIMIT = 8, TICKS = 72;
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const still = matchMedia("(prefers-reduced-motion: reduce)");

let board, state, now;
let showAll = false, showDetail = false;

/* The question */

// The three in the question, and the two engine names in the race.
const picks = () => [...document.querySelectorAll("[data-menu]")];
const opened = () => picks().find((p) => p.getAttribute("aria-expanded") === "true");

function openMenu(pick) {
  closeMenu();
  const options = menu(pick.dataset.menu, board, state), box = $("menu");
  box.innerHTML = options.map((o, i) => `<button type="button" data-option="${i}"${o.current ? ' aria-current="true"' : ""}>
    <span>${esc(o.label)}<small>${esc(o.note)}</small></span>${'<i class="unit"></i>'.repeat(o.units)}</button>`).join("");
  box.hidden = false;
  const under = pick.closest(".question, h3").getBoundingClientRect(), page = $("main").getBoundingClientRect();
  box.style.top = `${under.bottom - page.top}px`;
  box.style.left = `${Math.min(under.left - page.left, page.width - box.offsetWidth)}px`;
  box.onclick = (e) => {
    const chosen = e.target.closest("[data-option]");
    if (!chosen) return;
    closeMenu();
    showAll = false;
    go(options[chosen.dataset.option].state);
    document.querySelector(`[data-menu="${pick.dataset.menu}"]`).focus({ preventScroll: true });
  };
  pick.setAttribute("aria-expanded", "true");
  box.querySelector("[aria-current]").focus();
}

function closeMenu() {
  $("menu").hidden = true;
  opened()?.setAttribute("aria-expanded", "false");
}

function menuKeys(e) {
  if ($("menu").hidden) return;
  if (e.key === "Escape") {
    const pick = opened();
    closeMenu();
    pick.focus();
  }
  const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (!step) return;
  e.preventDefault();
  const options = [...$("menu").children];
  options[(options.indexOf(document.activeElement) + step + options.length) % options.length].focus();
}

/* The race */

const CODE = `import asyncio
import random
from dataclasses import dataclass, field


@dataclass
class Job:
    name: str
    attempts: int = 0
    errors: list[str] = field(default_factory=list)


class RetryQueue:
    """Run jobs with bounded retries and jittered backoff."""

    def __init__(self, workers=4, max_attempts=5, base_delay=0.2):
        self.queue = asyncio.Queue()
        self.workers = workers
        self.max_attempts = max_attempts
        self.base_delay = base_delay
        self.done, self.failed = [], []

    async def submit(self, job):
        await self.queue.put(job)

    def delay_for(self, attempt):
        ceiling = self.base_delay * 2 ** attempt
        return random.uniform(0, ceiling)

    async def _worker(self, handler):
        while True:
            job = await self.queue.get()
            try:
                await handler(job)
                self.done.append(job)
            except Exception as error:
                job.attempts += 1
                job.errors.append(str(error))
                if job.attempts >= self.max_attempts:
                    self.failed.append(job)
                else:
                    await asyncio.sleep(self.delay_for(job.attempts))
                    await self.queue.put(job)
            finally:
                self.queue.task_done()

    async def run(self, handler):
        tasks = [
            asyncio.create_task(self._worker(handler))
            for _ in range(self.workers)
        ]
        await self.queue.join()
        for task in tasks:
            task.cancel()
        return self.done, self.failed


async def main():
    jobs = RetryQueue(workers=8)
    for name in ("index", "embed", "publish"):
        await jobs.submit(Job(name))
    done, failed = await jobs.run(lambda job: asyncio.sleep(0.1))
    print(f"{len(done)} done, {len(failed)} failed")
`;
// Roughly token-sized pieces, enough for the longest replay.
const PIECES = CODE.match(/\s*[A-Za-z0-9]{1,5}|\s*[^\sA-Za-z0-9]{1,2}|\s+/g);

const PAUSE = 1600; // between the first race and the second

let frame, next, raced, heat = 0, moment = 0, inView = false, start = null;

function drawLanes() {
  const alone = now.rival === null;
  const lane = (e, side) => `<article class="lane ${side}">
    <h3>${alone ? esc(e.name) : `<button type="button" class="pick" data-menu="${side === "left" ? "left" : "rival"}" aria-haspopup="true" aria-expanded="false" title="Race a different engine">${esc(e.name)}</button>`}</h3>
    <div class="timer"><b></b><span class="quiet"></span></div>
    <div class="screen" aria-hidden="true"><pre></pre></div>
    <nav aria-label="${esc(e.name)}"><a href="${esc(e.source)}" target="_blank" rel="noopener">Get it</a><a href="${esc(e.receipts)}" target="_blank" rel="noopener">Receipts</a></nav>
  </article>`;
  $("lanes").innerHTML = lane(now.left, "left") + (alone ? "" : lane(now.rival, "right"));
}

function doing(race, run, stream, t) {
  if (t >= run.total || written(race, stream, t) === race.tokens) return "finished";
  if (t >= stream.first) return "writing";
  return t < stream.arrive || !race.prompt ? "waiting" : `reading ${race.prompt} prompt`;
}

function drawMoment(t) {
  moment = t;
  const race = now.races[heat];
  drawWall($("wall"), race, t);
  [...$("lanes").children].forEach((lane, i) => {
    const run = race.runs[i], [time, said, screen] = ["b", ".timer span", "pre"].map((q) => lane.querySelector(q));
    if (!run) { time.textContent = "–"; said.textContent = "no timings recorded"; screen.textContent = ""; return; }
    const at = Math.min(t, run.total), [stream] = run.streams;
    time.textContent = `${clock(at, run.total)} s`;
    if (run.streams.length === 1) {
      said.textContent = doing(race, run, stream, t);
      screen.textContent = PIECES.slice(0, written(race, stream, t)).join("");
    } else {
      const done = run.streams.filter((s) => written(race, s, t) === race.tokens).length;
      said.textContent = t >= run.total ? "all four finished" : `${done} of 4 finished`;
      screen.textContent = run.streams.map((s, n) => `${n + 1} ${String(written(race, s, t)).padStart(4)} tokens ${doing(race, run, s, t).split(" ")[0]}`).join("\n");
    }
  });
}

// Plays one race, then the other if asked. It waits until the wall is on screen, so nobody misses the start.
function play(which, both) {
  cancelAnimationFrame(frame);
  clearTimeout(next);
  heat = which;
  const race = now.races[heat], end = Math.max(0, ...race.runs.map((r) => r?.total || 0));
  $("raceTitle").textContent = race.title;
  $("raceNote").textContent = race.note;
  $("heats").innerHTML = now.races.map((r, i) => `<button type="button" data-heat="${i}" aria-pressed="${i === heat}">${esc(r.name)}</button>`).join("");
  start = null;
  if (still.matches || !end) return drawMoment(end);
  drawMoment(0);
  start = () => {
    start = null;
    const began = performance.now();
    const tick = () => {
      const t = ((performance.now() - began) / 1000) * race.speed;
      drawMoment(Math.min(t, end));
      if (t < end) frame = requestAnimationFrame(tick);
      else if (both && heat === 0) next = setTimeout(() => play(1), PAUSE);
    };
    tick();
  };
  if (inView) start();
}

/* The page */

function drawRanking() {
  const rows = showAll ? now.rows : now.rows.slice(0, ROW_LIMIT), solo = now.rows.length === 1;
  const button = ({ engine: e }, more = "") => {
    const label = e === now.left ? `${e.name}, in the race` : `Race ${e.name} against ${now.left.name}`;
    return `<button type="button" data-run="${esc(e.id)}" aria-label="${esc(label)}"><strong>${esc(e.name)}</strong>${more}</button>`;
  };
  const role = (e) => (e === now.top ? (solo ? "Only entry" : "Top pick") : e === now.left || e === now.rival ? "Racing" : "Race it");
  const heads = showDetail ? ["Place", "Engine", ...now.facts.filter((f) => !f.words).map((f) => f.label)] : ["Place", "Engine", now.head];
  $("ranking").className = showDetail ? "full" : "simple";
  $("ranking").innerHTML = `<thead><tr>${heads.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => {
    const cells = showDetail ? r.cells.map((c) => `<td>${esc(c)}</td>`).join("")
      : `<td><div class="score"><b>${esc(r.value)}</b><span class="bar"><i style="width:${r.share * 100}%"></i></span><span class="quiet">${role(r.engine)}</span></div></td>`;
    const setup = `<small><b${r.engine.weights.unchanged ? ' class="unchanged"' : ""}>${esc(r.engine.weights.label)}</b> ${showDetail ? "" : esc([r.badges, r.engine.setup].filter(Boolean).join(". "))}</small>`;
    return `<tr${r.engine === now.top ? ' class="top"' : ""}><td class="place">${r.place}</td><th scope="row">${button(r, setup)}</th>${cells}</tr>`;
  }).join("")}</tbody>`;
  $("detail").textContent = showDetail ? "Show the simple ranking" : "Show every measurement";
  $("more").hidden = now.rows.length <= ROW_LIMIT;
  $("more").textContent = showAll ? `Show the top ${ROW_LIMIT}` : `Show all ${now.rows.length}`;
  $("listHint").hidden = solo;
}

function draw() {
  now = view(board, state);
  const { top, left, rival } = now;
  const labels = { sparks: sparks(state.tier), model: state.model, use: USES[state.use].label };
  for (const p of document.querySelectorAll(".question .pick")) p.textContent = labels[p.dataset.menu];
  $("answer").textContent = `Run ${top.name}.`;
  $("reason").textContent = now.reason;
  $("weights").textContent = `${now.weights.says} ${now.weights.offer}`;
  $("swap").textContent = now.weights.action;
  $("swap").hidden = !now.weights.next;
  $("cautions").innerHTML = now.cautions.map((c) => `<p>${esc(c)}</p>`).join("");
  $("get").href = top.source;
  $("receipts").href = top.receipts;
  $("setup").textContent = top.setup;
  $("dial").innerHTML = `${Array.from({ length: TICKS }, (_, i) => `<i style="rotate: ${(i * 360) / TICKS}deg"${i / TICKS < top.index / 100 ? ' class="on"' : ""}></i>`).join("")}<p><b>${top.index.toFixed(1)}</b>SparkIndex</p>`;
  $("facts").innerHTML = now.facts.map((f) => {
    const cell = (who) => `<td class="${f.words ? "words" : f.winner === who ? "won" : f.winner ? "lost" : ""}">${esc(f[who])}${f.shares ? `<i class="meter" style="width: ${f.shares[who] * 100}%"></i>` : ""}</td>`;
    return `<tr><th scope="row">${esc(f.label)}<small>${esc(f.hint)}</small></th>${cell("top")}${cell("rival")}</tr>`;
  }).join("");
  $("listTitle").textContent = now.title;
  drawRanking();
  document.title = `${top.name} for ${state.model} · SparkModelBench`;

  const key = [state.use, left.id, rival?.id].join();
  if (key === raced) return;
  raced = key;
  drawLanes();
  play(0, true);
}

function go(next) {
  state = next;
  history.pushState(null, "", writeLink(state));
  draw();
}

function follow() {
  closeMenu();
  state = readLink(location.search, board);
  draw();
}

function listen() {
  document.addEventListener("click", (e) => {
    const pick = e.target.closest("[data-menu]");
    if (pick && pick !== opened()) openMenu(pick);
    else if (pick || !e.target.closest("#menu")) closeMenu();
  });
  $("main").addEventListener("keydown", menuKeys);
  $("main").addEventListener("focusout", (e) => { if (e.relatedTarget && !e.relatedTarget.closest("[data-menu], #menu")) closeMenu(); });
  $("again").addEventListener("click", () => play(heat));
  $("heats").addEventListener("click", (e) => {
    const chosen = e.target.closest("[data-heat]")?.dataset.heat;
    if (!chosen) return;
    play(Number(chosen));
    $("heats").children[chosen].focus();
  });
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) start?.(); }, { threshold: 0.4 }).observe($("wall"));
  new ResizeObserver(() => drawMoment(moment)).observe($("wall"));
  $("swap").addEventListener("click", () => { showAll = false; go(now.weights.next); });
  $("more").addEventListener("click", () => { showAll = !showAll; drawRanking(); });
  $("detail").addEventListener("click", () => { showDetail = !showDetail; drawRanking(); });
  $("ranking").addEventListener("click", (e) => {
    const id = e.target.closest("[data-run]")?.dataset.run;
    if (!id) return;
    if (id !== now.left.id) go({ ...state, run: id });
    $("compare").scrollIntoView({ behavior: still.matches ? "auto" : "smooth" });
  });
  $("copy").addEventListener("click", async () => {
    const url = new URL(writeLink(state), location.href).href;
    try {
      await navigator.clipboard.writeText(url);
      $("copy").textContent = "Copied";
      setTimeout(() => { $("copy").textContent = "Copy link"; }, 1600);
    } catch (_) {
      prompt("Copy this link:", url);
    }
  });
  addEventListener("popstate", follow);
}

$("theme").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  if (now) drawMoment(moment);
  try { localStorage.setItem("smb-theme", next); } catch (_) {}
});

try {
  const response = await fetch("data/leaderboard.json?v=8.2", { cache: "no-cache" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  board = loadBoard(await response.json());
  $("updated").textContent = `Results through ${new Date(board.updated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}.`;
  listen();
  $("main").hidden = false;
  $("status").hidden = true;
  follow();
} catch (error) {
  $("status").textContent = `The results didn’t load (${error.message}). Reload the page to try again.`;
}
