// SPDX-License-Identifier: AGPL-3.0-only
import { USES, clock, loadBoard, menu, readLink, replay, sparks, view, writeLink } from "./picks.mjs?v=2";

const ROW_LIMIT = 8;
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const still = matchMedia("(prefers-reduced-motion: reduce)");

let board, state, now;
let showAll = false, showDetail = false;

/* The question */

const picks = [...document.querySelectorAll("[data-menu]")];

function openMenu(pick) {
  const options = menu(pick.dataset.menu, board, state), box = $("menu");
  box.innerHTML = options.map((o, i) => `<button type="button" data-option="${i}"${o.current ? ' aria-current="true"' : ""}>
    <span>${esc(o.label)}<small>${esc(o.note)}</small></span>${'<i class="unit"></i>'.repeat(o.units)}</button>`).join("");
  box.style.top = `${pick.closest(".question").offsetTop + pick.closest(".question").offsetHeight}px`;
  box.hidden = false;
  box.onclick = (e) => {
    const chosen = e.target.closest("[data-option]");
    if (!chosen) return;
    closeMenu();
    pick.focus();
    showAll = false;
    go(options[chosen.dataset.option].state);
  };
  for (const p of picks) p.setAttribute("aria-expanded", String(p === pick));
  box.scrollTop = 0;
  box.querySelector("[aria-current]").focus();
}

function closeMenu() {
  $("menu").hidden = true;
  for (const p of picks) p.setAttribute("aria-expanded", "false");
}

function menuKeys(e) {
  if ($("menu").hidden) return;
  if (e.key === "Escape") {
    const pick = picks.find((p) => p.getAttribute("aria-expanded") === "true");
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

let frame, raced;

function drawLanes() {
  $("lanes").innerHTML = [now.top, now.rival].filter(Boolean).map((e) => `<article class="lane">
    <div class="bar"><i></i></div><h3>${esc(e.name)}</h3>
    <div class="timer"><b></b><span class="quiet"></span></div>
    <div class="screen" aria-hidden="true"><pre></pre></div>
    <nav aria-label="${esc(e.name)}"><a href="${esc(e.source)}" target="_blank" rel="noopener">Get it</a><a href="${esc(e.receipts)}" target="_blank" rel="noopener">Receipts</a></nav>
  </article>`).join("");
}

function play() {
  cancelAnimationFrame(frame);
  const { race, top, rival } = now, start = performance.now();
  const lanes = [...$("lanes").children].map((lane, i) => ({
    run: replay(race, i ? rival : top), bar: lane.querySelector(".bar i"), time: lane.querySelector("b"), said: lane.querySelector(".timer span"), text: lane.querySelector("pre"),
  }));
  const tick = () => {
    const t = still.matches ? Infinity : (performance.now() - start) / 1000;
    let running = false;
    for (const { run, bar, time, said, text } of lanes) {
      if (!run) { time.textContent = "–"; said.textContent = "not measured"; bar.style.transform = "scaleX(0)"; continue; }
      const at = Math.min(t, run.total), written = Math.min(race.tokens, Math.floor(Math.max(0, at - run.wait) * run.rate + 1e-6));
      running ||= t < run.total;
      time.textContent = `${clock(at, run.total)} s`;
      said.textContent = t >= run.total ? "finished" : at >= run.wait ? "writing" : race.prompt ? `reading ${race.prompt} prompt` : "waiting";
      bar.style.transform = `scaleX(${at / run.total})`;
      text.textContent = PIECES.slice(0, written).join("");
    }
    if (running) frame = requestAnimationFrame(tick);
  };
  tick();
}

/* The page */

function drawRanking() {
  const rows = showAll ? now.rows : now.rows.slice(0, ROW_LIMIT), solo = now.rows.length === 1;
  const button = ({ engine: e }, more = "") => {
    const label = e === now.top ? `${e.name}, ${solo ? "only entry" : "top pick"}` : `Compare ${e.name} with ${now.top.name}`;
    return `<button type="button" data-run="${esc(e.id)}" aria-label="${esc(label)}"><strong>${esc(e.name)}</strong>${more}</button>`;
  };
  const role = (e) => (e === now.top ? (solo ? "Only entry" : "Top pick") : e === now.rival ? "Comparing" : "Compare");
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
  const { top, rival, race } = now;
  const labels = { sparks: sparks(state.tier), model: state.model, use: USES[state.use].label };
  for (const p of picks) p.textContent = labels[p.dataset.menu];
  $("answer").textContent = `Run ${top.name}.`;
  $("reason").textContent = now.reason;
  $("weights").textContent = `${now.weights.says} ${now.weights.offer}`;
  $("swap").textContent = now.weights.action;
  $("swap").hidden = !now.weights.next;
  $("cautions").innerHTML = now.cautions.map((c) => `<p>${esc(c)}</p>`).join("");
  $("get").href = top.source;
  $("receipts").href = top.receipts;
  $("setup").textContent = top.setup;
  $("raceTitle").textContent = race.title;
  $("raceNote").textContent = `${race.note} Replayed from measured speeds, in real time.`;
  $("facts").innerHTML = now.facts.map((f) => {
    const cell = (who) => `<td class="${f.words ? "words" : f.winner === who ? "won" : f.winner ? "lost" : ""}">${esc(f[who])}</td>`;
    return `<tr><th scope="row">${esc(f.label)}<small>${esc(f.hint)}</small></th>${cell("top")}${cell("rival")}</tr>`;
  }).join("");
  $("listTitle").textContent = now.title;
  drawRanking();
  document.title = `${top.name} for ${state.model} · SparkModelBench`;

  const key = [state.use, top.id, rival?.id].join();
  if (key === raced) return;
  raced = key;
  drawLanes();
  play();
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
  for (const p of picks) p.addEventListener("click", () => (p.getAttribute("aria-expanded") === "true" ? closeMenu() : openMenu(p)));
  document.addEventListener("click", (e) => { if (!e.target.closest("[data-menu], #menu")) closeMenu(); });
  $("ask").addEventListener("keydown", menuKeys);
  $("ask").addEventListener("focusout", (e) => { if (e.relatedTarget && !e.relatedTarget.closest("[data-menu], #menu")) closeMenu(); });
  $("again").addEventListener("click", play);
  $("swap").addEventListener("click", () => { showAll = false; go(now.weights.next); });
  $("more").addEventListener("click", () => { showAll = !showAll; drawRanking(); });
  $("detail").addEventListener("click", () => { showDetail = !showDetail; drawRanking(); });
  $("ranking").addEventListener("click", (e) => {
    const id = e.target.closest("[data-run]")?.dataset.run;
    if (!id) return;
    if (id !== now.top.id) go({ ...state, run: id });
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
