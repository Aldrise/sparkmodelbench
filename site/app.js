// SPDX-License-Identifier: AGPL-3.0-only
(() => {
  const PILLARS = [
    { key: "quality", label: "Quality & Gates", max: 30, color: "#34d399" },
    { key: "c4", label: "Staggered C4", max: 25, color: "#00e5ff" },
    { key: "prefill", label: "Prefill & Replay", max: 20, color: "#a78bfa" },
    { key: "decode", label: "Decode", max: 15, color: "#ff9f1c" },
    { key: "concurrency", label: "Concurrency", max: 10, color: "#f472b6" },
  ];

  const FIDELITY_META = {
    lossless: { cls: "fid-lossless", icon: "◆", label: "Lossless" },
    calibrated: { cls: "fid-calibrated", icon: "◈", label: "Calibrated" },
    lossy: { cls: "fid-lossy", icon: "⚠", label: "Lossy" },
  };

  const state = {
    data: null,
    family: "all",
    fidelity: "all",
    hardware: "all",
    search: "",
    sortKey: "composite",
    sortDir: "desc",
    chartType: "composite",
    colorMap: new Map(),
  };

  const $ = (id) => document.getElementById(id);

  function fmt(v, digits = 2) {
    if (v === null || v === undefined || Number.isNaN(v)) return "—";
    return Number(v).toLocaleString("en-US", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
  }

  function fmtInt(v) {
    if (v === null || v === undefined || Number.isNaN(v)) return "—";
    return Math.round(Number(v)).toLocaleString("en-US");
  }

  function fmtCtx(v) {
    if (!v) return "";
    if (v >= 1048576) return "1M ctx";
    return `${Math.round(v / 1024)}K ctx`;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fidelityBadge(run, showDetail = false) {
    const f = FIDELITY_META[run.fidelity] || FIDELITY_META.calibrated;
    const tip = run.fidelity_label || run.precision_short || f.label;
    const text = showDetail && run.fidelity_label ? `${f.icon} ${f.label} · ${run.fidelity_label}` : `${f.icon} ${f.label}`;
    return `<span class="fid-badge ${f.cls}" title="${esc(tip)}">${esc(text)}</span>`;
  }

  function assignColors(runs) {
    state.colorMap.clear();
    let idx = 0;
    const compPalette = ["#34d399", "#a78bfa", "#fb7185", "#2dd4bf", "#818cf8"];
    for (const r of runs) {
      if (r.engine_vendor === "Enntity" && !r.engine_display.includes("Strict")) {
        state.colorMap.set(r.id, r.model_display.includes("LingSante") ? "#fb923c" : "#ff9f1c");
      } else if (r.engine_vendor === "Enntity") {
        state.colorMap.set(r.id, "#00e5ff");
      } else {
        state.colorMap.set(r.id, compPalette[idx++ % compPalette.length]);
      }
    }
  }

  function colorFor(run) {
    return state.colorMap.get(run.id) || "#00e5ff";
  }

  function getSortValue(run, key) {
    const m = run.metrics;
    switch (key) {
      case "composite":
        return run.composite?.total ?? null;
      case "engine":
        return `${run.model_display} ${run.engine_display}`.toLowerCase();
      case "hardware":
        return run.hardware_short.toLowerCase();
      case "quality":
        return m.quality.total ? m.quality.passed / m.quality.total : -1;
      case "decode_code":
        return m.decode.code?.tokens_s ?? null;
      case "decode_prose":
        return m.decode.prose?.tokens_s ?? null;
      case "decode_structured":
        return m.decode.structured?.tokens_s ?? null;
      case "prefill_32k":
        return m.prefill["32768"]?.cold_tokens_s ?? null;
      case "replay_32k":
        return m.prefill["32768"]?.replay_ttft_s ?? null;
      case "c4_wall":
        return m.c4?.median_wall_s ?? null;
      case "c8_agg":
        return m.concurrency["8"]?.aggregate_tokens_s ?? null;
      default:
        return null;
    }
  }

  function filteredRuns() {
    const q = state.search.trim().toLowerCase();
    const list = state.data.runs.filter((r) => {
      if (state.family !== "all" && r.model_family !== state.family) return false;
      if (state.fidelity !== "all" && r.fidelity !== state.fidelity) return false;
      if (state.hardware !== "all" && r.hardware_group !== state.hardware) return false;
      if (q) {
        const hay = [
          r.model_family,
          r.model_display,
          r.engine_display,
          r.engine_vendor,
          r.precision_short,
          r.fidelity,
          r.fidelity_label,
          r.hardware_short,
          r.appliance?.drafter || "",
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const dir = state.sortDir === "asc" ? 1 : -1;
    list.sort((a, b) => {
      const va = getSortValue(a, state.sortKey);
      const vb = getSortValue(b, state.sortKey);
      if (va === null && vb === null) return 0;
      if (va === null) return 1;
      if (vb === null) return -1;
      if (typeof va === "string") return va.localeCompare(vb) * dir;
      return (va - vb) * dir;
    });
    return list;
  }

  function initKPIs() {
    const runs = state.data.runs;
    $("kpiRuns").textContent = runs.length;
    $("kpiFamilies").textContent = state.data.model_families.length;
    const verified = runs.filter((r) => r.metrics.cold_cache_verified).length;
    $("kpiVerified").textContent = `${verified}/${runs.length}`;
    const nonLossy = runs.filter((r) => r.fidelity !== "lossy").length;
    $("kpiFidelity").textContent = `${nonLossy}/${runs.length}`;
  }

  function initFilters() {
    const tabsEl = $("familyTabs");
    const counts = { all: state.data.runs.length };
    for (const r of state.data.runs) {
      counts[r.model_family] = (counts[r.model_family] || 0) + 1;
    }

    const families = ["all", ...state.data.model_families];
    tabsEl.innerHTML = families
      .map((f) => {
        const label = f === "all" ? "All Models" : f;
        const active = f === state.family ? "active" : "";
        return `<button class="family-tab ${active}" data-family="${esc(f)}" role="tab" aria-selected="${f === state.family}">
          ${esc(label)} <span class="tab-count">${counts[f] || 0}</span>
        </button>`;
      })
      .join("");

    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".family-tab");
      if (!btn) return;
      state.family = btn.dataset.family;
      tabsEl.querySelectorAll(".family-tab").forEach((b) => {
        const isAct = b.dataset.family === state.family;
        b.classList.toggle("active", isAct);
        b.setAttribute("aria-selected", String(isAct));
      });
      render();
    });

    $("fidelityFilter").addEventListener("change", (e) => {
      state.fidelity = e.target.value;
      render();
    });

    const hwSel = $("hardwareFilter");
    for (const hw of state.data.hardware_groups) {
      const opt = document.createElement("option");
      opt.value = hw;
      opt.textContent = hw;
      hwSel.appendChild(opt);
    }
    hwSel.addEventListener("change", () => {
      state.hardware = hwSel.value;
      render();
    });

    $("searchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      render();
    });

    document.querySelectorAll(".leaderboard-table th.sortable").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.dataset.sort;
        const lowerIsBetter = key === "replay_32k" || key === "c4_wall" || key === "engine" || key === "hardware";
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === "desc" ? "asc" : "desc";
        } else {
          state.sortKey = key;
          state.sortDir = lowerIsBetter ? "asc" : "desc";
        }
        document.querySelectorAll(".leaderboard-table th.sortable").forEach((el) => {
          el.classList.remove("active", "asc", "desc");
        });
        th.classList.add("active", state.sortDir);
        render();
      });
    });

    $("chartTabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      state.chartType = btn.dataset.chart;
      $("chartTabs").querySelectorAll(".seg-btn").forEach((b) => {
        const act = b.dataset.chart === state.chartType;
        b.classList.toggle("active", act);
        b.setAttribute("aria-selected", String(act));
      });
      renderChart(filteredRuns());
    });
  }

  function renderRingSvg(score, strokeColor, size = 66) {
    const r = 27;
    const circ = 2 * Math.PI * r;
    const pct = Math.max(0, Math.min(1, score / 100));
    const offset = circ * (1 - pct);
    return `<div class="ring-wrap" style="width:${size}px;height:${size}px">
      <svg viewBox="0 0 64 64" width="${size}" height="${size}">
        <circle cx="32" cy="32" r="${r}" fill="none" stroke="var(--border)" stroke-width="5" />
        <circle cx="32" cy="32" r="${r}" fill="none" stroke="${strokeColor}" stroke-width="5"
          stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
          transform="rotate(-90 32 32)" />
      </svg>
      <div class="ring-val">${fmt(score, 1)}<span>INDEX</span></div>
    </div>`;
  }

  function renderPillarStack(pillars, cls = "pillar-stack") {
    return `<div class="${cls}" title="${PILLARS.map((p) => `${p.label}: ${fmt(pillars[p.key], 1)}/${p.max}`).join(" · ")}">
      ${PILLARS.map((p) => `<div class="pillar-seg" style="width:${Math.max(0, pillars[p.key] || 0)}%;background:${p.color}"></div>`).join("")}
    </div>`;
  }

  function renderPodium(runs) {
    const el = $("podium");
    const byScore = [...runs].sort((a, b) => (b.composite?.total || 0) - (a.composite?.total || 0));
    const top = byScore.slice(0, 3);
    if (!top.length) {
      el.innerHTML = "";
      return;
    }

    const ringColors = ["#ff9f1c", "#00e5ff", "#a78bfa"];
    el.innerHTML = top
      .map((r, idx) => {
        const m = r.metrics;
        const q = m.quality;
        const p32 = m.prefill["32768"]?.cold_tokens_s;
        const c4w = m.c4?.median_wall_s;
        return `<article class="podium-card hud-card podium-${idx + 1}" data-id="${esc(r.id)}">
          <div class="podium-top">
            <div>
              <div class="podium-rank">#0${idx + 1} · ${esc(r.hardware_short)}</div>
              <div class="podium-engine">${esc(r.engine_display)}</div>
              <div class="podium-model">${esc(r.model_display)}</div>
            </div>
            ${renderRingSvg(r.composite.total, ringColors[idx] || "#00e5ff")}
          </div>
          <div class="podium-badges">
            ${fidelityBadge(r)}
            ${r.engine_vendor === "Enntity" ? `<span class="badge badge-enntity">Enntity</span>` : `<span class="badge badge-neutral">${esc(r.engine_tag || r.engine_vendor)}</span>`}
            ${m.cold_cache_verified ? `<span class="badge-verified-sm">Cold ✓</span>` : ""}
          </div>
          ${renderPillarStack(r.composite.pillars)}
          <div class="podium-stats">
            <div>
              <div class="p-stat-k">Quality</div>
              <div class="p-stat-v">${q.passed}/${q.total}${q.has_footnote ? "*" : ""}</div>
            </div>
            <div>
              <div class="p-stat-k">Stag. C4</div>
              <div class="p-stat-v">${c4w != null ? `${fmt(c4w, 1)}s` : "—"}</div>
            </div>
            <div>
              <div class="p-stat-k">Prefill 32K</div>
              <div class="p-stat-v">${p32 != null ? `${fmtInt(p32)}` : "—"}</div>
            </div>
          </div>
        </article>`;
      })
      .join("");

    el.querySelectorAll(".podium-card[data-id]").forEach((card) => {
      card.addEventListener("click", () => {
        const run = state.data.runs.find((x) => x.id === card.dataset.id);
        if (run) openDrawer(run);
      });
    });
  }

  function renderTable(runs) {
    $("tableCount").textContent = `${runs.length} RUN${runs.length === 1 ? "" : "S"}`;
    const tbody = $("tableBody");
    if (!runs.length) {
      tbody.innerHTML = `<tr><td colspan="12" style="text-align:center;padding:36px;color:var(--text-muted)">No runs match your current filters.</td></tr>`;
      return;
    }

    const maxScore = Math.max(...runs.map((r) => r.composite?.total || 0), 1);
    const maxCode = Math.max(...runs.map((r) => r.metrics.decode.code?.tokens_s || 0), 1);
    const maxProse = Math.max(...runs.map((r) => r.metrics.decode.prose?.tokens_s || 0), 1);
    const maxStruct = Math.max(...runs.map((r) => r.metrics.decode.structured?.tokens_s || 0), 1);
    const maxP32 = Math.max(...runs.map((r) => r.metrics.prefill["32768"]?.cold_tokens_s || 0), 1);
    const maxC8 = Math.max(...runs.map((r) => r.metrics.concurrency["8"]?.aggregate_tokens_s || 0), 1);

    const bestVals = {
      score: maxScore,
      code: maxCode,
      prose: maxProse,
      struct: maxStruct,
      p32: maxP32,
      c8: maxC8,
      rep32: Math.min(...runs.map((r) => r.metrics.prefill["32768"]?.replay_ttft_s ?? Infinity)),
      c4: Math.min(...runs.map((r) => r.metrics.c4?.median_wall_s ?? Infinity)),
    };

    const showBest = runs.length > 1;

    tbody.innerHTML = runs
      .map((r, i) => {
        const m = r.metrics;
        const c = colorFor(r);
        const q = m.quality;
        const qCls = q.passed === q.total && q.total > 0 ? "badge-pass" : q.passed > 0 ? "badge-partial" : "badge-fail";
        const qLabel = `${q.passed}/${q.total}${q.has_footnote ? "*" : ""}`;

        const gatesOk = m.gates_passed === m.gates_total;
        const gateHtml = `<span class="badge ${gatesOk ? "badge-neutral" : "badge-partial"}" title="RigMark decode completion gates">${m.gates_passed}/${m.gates_total} gates</span>`;
        const coldHtml = m.cold_cache_verified ? `<span class="badge-verified-sm" title="Zero cached tokens reported on all cold prefill passes">Cold ✓</span>` : "";

        const score = r.composite.total;
        const code = m.decode.code?.tokens_s ?? null;
        const prose = m.decode.prose?.tokens_s ?? null;
        const struct = m.decode.structured?.tokens_s ?? null;
        const p32 = m.prefill["32768"]?.cold_tokens_s ?? null;
        const rep32 = m.prefill["32768"]?.replay_ttft_s ?? null;
        const c4 = m.c4?.median_wall_s ?? null;
        const c4Incomplete = m.c4 && !m.c4.all_complete;
        const c8 = m.concurrency["8"]?.aggregate_tokens_s ?? null;

        const bar = (val, max) =>
          val !== null
            ? `<div class="mini-bar"><div class="mini-bar-fill" style="width:${Math.max(4, (val / max) * 100)}%;background:${c}"></div></div>`
            : "";

        return `<tr data-id="${esc(r.id)}">
          <td class="col-rank ${i === 0 ? "rank-1" : ""}">${i + 1}</td>
          <td>
            <div class="model-cell">
              <div class="model-line">
                <span class="dot-color" style="background:${c}"></span>
                <span class="engine-name">${esc(r.engine_display)}</span>
                ${fidelityBadge(r)}
                ${r.engine_vendor === "Enntity" ? `<span class="badge badge-enntity">Enntity</span>` : ""}
              </div>
              <div class="model-sub">
                <span>${esc(r.model_display)}</span>
                <span>·</span>
                <span>${esc(r.precision_short)}</span>
                ${r.context_limit ? `<span>· ${fmtCtx(r.context_limit)}</span>` : ""}
                ${gateHtml}
                ${coldHtml}
              </div>
            </div>
          </td>
          <td class="num">
            <div class="metric-cell">
              <span class="score-pill ${showBest && score === bestVals.score ? "top-score" : ""}">${fmt(score, 1)}</span>
              ${renderPillarStack(r.composite.pillars, "mini-stack")}
            </div>
          </td>
          <td>
            <div class="model-cell">
              <span>${esc(r.hardware_short)}</span>
              <span class="metric-sub mono">${esc(r.date)}</span>
            </div>
          </td>
          <td class="num">
            <span class="badge ${qCls}">${qLabel}</span>
            ${q.total_wall_s ? `<div class="metric-sub">${fmt(q.total_wall_s, 1)}s</div>` : ""}
          </td>
          <td class="num">
            <span class="metric-main ${showBest && c4 === bestVals.c4 ? "metric-best" : ""}">${c4 !== null ? `${fmt(c4, 2)}s${c4Incomplete ? "*" : ""}` : "—"}</span>
            ${m.c4?.max_gap_s !== null && m.c4?.max_gap_s !== undefined ? `<div class="metric-sub">gap ${fmt(m.c4.max_gap_s, 2)}s</div>` : ""}
          </td>
          <td class="num">
            <div class="metric-cell">
              <span class="metric-main ${showBest && code === bestVals.code ? "metric-best" : ""}">${fmt(code, 1)}</span>
              ${bar(code, maxCode)}
            </div>
          </td>
          <td class="num">
            <div class="metric-cell">
              <span class="metric-main ${showBest && prose === bestVals.prose ? "metric-best" : ""}">${fmt(prose, 1)}</span>
              ${bar(prose, maxProse)}
            </div>
          </td>
          <td class="num">
            <div class="metric-cell">
              <span class="metric-main ${showBest && struct === bestVals.struct ? "metric-best" : ""}">${fmt(struct, 1)}</span>
              ${bar(struct, maxStruct)}
            </div>
          </td>
          <td class="num">
            <div class="metric-cell">
              <span class="metric-main ${showBest && p32 === bestVals.p32 ? "metric-best" : ""}">${p32 !== null ? fmtInt(p32) : r.errors?.prefill ? "404*" : "—"}</span>
              ${bar(p32, maxP32)}
            </div>
          </td>
          <td class="num">
            <span class="metric-main ${showBest && rep32 === bestVals.rep32 ? "metric-best" : ""}">${rep32 !== null ? `${fmt(rep32, 2)}s` : "—"}</span>
          </td>
          <td class="num">
            <div class="metric-cell">
              <span class="metric-main ${showBest && c8 === bestVals.c8 ? "metric-best" : ""}">${fmt(c8, 1)}</span>
              ${bar(c8, maxC8)}
            </div>
          </td>
        </tr>`;
      })
      .join("");

    tbody.querySelectorAll("tr[data-id]").forEach((tr) => {
      tr.addEventListener("click", () => {
        const run = state.data.runs.find((x) => x.id === tr.dataset.id);
        if (run) openDrawer(run);
      });
    });
  }

  /* ---------------- Charts (Pure Responsive SVG) ---------------- */

  function showTooltip(e, html) {
    const tip = $("tooltip");
    tip.innerHTML = html;
    tip.hidden = false;
    const pad = 14;
    const x = Math.min(window.innerWidth - tip.offsetWidth - pad, e.clientX + pad);
    const y = Math.min(window.innerHeight - tip.offsetHeight - pad, e.clientY + pad);
    tip.style.left = `${Math.max(pad, x)}px`;
    tip.style.top = `${Math.max(pad, y)}px`;
  }

  function hideTooltip() {
    $("tooltip").hidden = true;
  }

  function renderChart(runs) {
    const container = $("chartContainer");
    const legend = $("chartLegend");
    const scopeLabel = state.family === "all" ? "All model families" : state.family;

    if (!runs.length) {
      container.innerHTML = `<div style="padding:48px;text-align:center;color:var(--text-muted)">No runs to chart.</div>`;
      legend.innerHTML = "";
      return;
    }

    if (state.chartType === "composite") {
      $("chartSubtitle").textContent = `${scopeLabel} · SparkIndex 5-pillar stacked breakdown (0–100, higher is better)`;
      renderCompositeChart(container, legend, runs);
    } else if (state.chartType === "decode") {
      $("chartSubtitle").textContent = `${scopeLabel} · Median single-stream decode throughput (tok/s, higher is better)`;
      renderDecodeChart(container, legend, runs);
    } else if (state.chartType === "prefill") {
      $("chartSubtitle").textContent = `${scopeLabel} · Cold prefill throughput across 8K–256K prompt depths (tok/s, higher is better)`;
      renderLineChart(container, legend, runs, {
        xKeys: ["8192", "32768", "65536", "131072", "262144"],
        xLabels: ["8K", "32K", "64K", "128K", "256K"],
        getVal: (r, k) => r.metrics.prefill[k]?.cold_tokens_s ?? null,
        unit: "tok/s",
        formatY: (v) => (v >= 1000 ? `${(v / 1000).toFixed(1)}K` : String(Math.round(v))),
      });
    } else if (state.chartType === "concurrency") {
      $("chartSubtitle").textContent = `${scopeLabel} · RigMark concurrency aggregate throughput across 1–8 simultaneous requests (tok/s, higher is better)`;
      renderLineChart(container, legend, runs, {
        xKeys: ["1", "2", "4", "8"],
        xLabels: ["C1", "C2", "C4", "C8"],
        getVal: (r, k) => r.metrics.concurrency[k]?.aggregate_tokens_s ?? null,
        unit: "tok/s",
        formatY: (v) => String(Math.round(v)),
      });
    } else {
      $("chartSubtitle").textContent = `${scopeLabel} · Staggered C4 (4×16K cold arrivals, 1s apart) median wall time (seconds, lower is better)`;
      renderC4Chart(container, legend, runs);
    }
  }

  function renderCompositeChart(container, legend, runs) {
    const sorted = [...runs].sort((a, b) => (b.composite?.total || 0) - (a.composite?.total || 0));
    const rowH = 38;
    const padL = 235;
    const padR = 86;
    const padT = 16;
    const padB = 28;
    const W = 940;
    const H = padT + sorted.length * rowH + padB;
    const plotW = W - padL - padR;

    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:100%;display:block">`;
    for (let v = 0; v <= 100; v += 20) {
      const x = padL + (v / 100) * plotW;
      svg += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${H - padB}" stroke="var(--border)" stroke-dasharray="${v === 0 ? "" : "3,4"}" />`;
      svg += `<text x="${x}" y="${H - 8}" text-anchor="middle" fill="var(--text-dim)" font-size="11" font-family="var(--font-mono)">${v}</text>`;
    }

    sorted.forEach((r, idx) => {
      const y0 = padT + idx * rowH;
      const fidIcon = FIDELITY_META[r.fidelity]?.icon || "";
      const label = state.family === "all" ? `${r.engine_display} (${r.model_display})` : r.engine_display;
      const shortLabel = label.length > 30 ? label.slice(0, 29) + "…" : label;
      svg += `<text x="${padL - 12}" y="${y0 + 22}" text-anchor="end" fill="var(--text)" font-size="12" font-weight="600">${esc(shortLabel)}</text>`;

      let cursorX = padL;
      PILLARS.forEach((p) => {
        const val = r.composite.pillars[p.key] || 0;
        if (val <= 0) return;
        const segW = (val / 100) * plotW;
        const tip = `<strong>${r.engine_display}</strong> (${r.fidelity})<br>${p.label}: <span class='mono'>${fmt(val, 1)} / ${p.max}</span><br>Total SparkIndex: <span class='mono'>${fmt(r.composite.total, 1)}</span>`;
        svg += `<rect class="chart-hit" data-tip="${esc(tip)}" x="${cursorX.toFixed(1)}" y="${y0 + 8}" width="${Math.max(1.5, segW - 1.5).toFixed(1)}" height="18" rx="3" fill="${p.color}" opacity="0.92" />`;
        cursorX += segW;
      });

      const fidColor = r.fidelity === "lossy" ? "var(--red)" : r.fidelity === "lossless" ? "var(--green-bright)" : "var(--cyan)";
      svg += `<text x="${cursorX + 8}" y="${y0 + 21}" fill="var(--text)" font-size="12" font-weight="700" font-family="var(--font-mono)">${fmt(r.composite.total, 1)} <tspan fill="${fidColor}" font-size="10.5">${fidIcon}</tspan></text>`;
    });

    svg += `</svg>`;
    container.innerHTML = svg;
    legend.innerHTML = PILLARS.map(
      (p) => `<span class="legend-item"><span class="legend-dot" style="background:${p.color}"></span>${p.label} (${p.max})</span>`
    ).join("");
    bindTooltips(container);
  }

  function renderDecodeChart(container, legend, runs) {
    const rowH = 44;
    const padL = 235;
    const padR = 64;
    const padT = 18;
    const padB = 28;
    const W = 940;
    const H = padT + runs.length * rowH + padB;
    const plotW = W - padL - padR;

    const maxV = Math.max(
      ...runs.flatMap((r) => [
        r.metrics.decode.code?.tokens_s || 0,
        r.metrics.decode.prose?.tokens_s || 0,
        r.metrics.decode.structured?.tokens_s || 0,
      ]),
      10
    );
    const niceMax = Math.ceil(maxV / 20) * 20;

    const workloads = [
      { key: "structured", label: "Structured", color: "#00e5ff" },
      { key: "code", label: "Code", color: "#ff9f1c" },
      { key: "prose", label: "Prose", color: "#a78bfa" },
    ];

    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:100%;display:block">`;
    for (let i = 0; i <= 5; i++) {
      const val = (niceMax / 5) * i;
      const x = padL + (val / niceMax) * plotW;
      svg += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${H - padB}" stroke="var(--border)" stroke-dasharray="${i === 0 ? "" : "3,4"}" />`;
      svg += `<text x="${x}" y="${H - 8}" text-anchor="middle" fill="var(--text-dim)" font-size="11" font-family="var(--font-mono)">${Math.round(val)}</text>`;
    }

    runs.forEach((r, idx) => {
      const y0 = padT + idx * rowH;
      const label = state.family === "all" ? `${r.engine_display} (${r.model_display})` : r.engine_display;
      const shortLabel = label.length > 30 ? label.slice(0, 29) + "…" : label;
      svg += `<text x="${padL - 12}" y="${y0 + 23}" text-anchor="end" fill="var(--text)" font-size="12" font-weight="600">${esc(shortLabel)}</text>`;

      workloads.forEach((wl, wi) => {
        const val = r.metrics.decode[wl.key]?.tokens_s;
        if (val == null) return;
        const barY = y0 + 5 + wi * 11;
        const barW = Math.max(2, (val / niceMax) * plotW);
        svg += `<rect class="chart-hit" data-tip="${esc(`<strong>${r.engine_display}</strong><br>${r.model_display} · ${r.fidelity}<br>${wl.label}: <span class='mono'>${fmt(val, 2)} tok/s</span>`)}" x="${padL}" y="${barY}" width="${barW}" height="9" rx="3" fill="${wl.color}" opacity="0.92" />`;
        if (wi === 1) {
          svg += `<text x="${padL + barW + 6}" y="${barY + 8}" fill="var(--text-muted)" font-size="10.5" font-family="var(--font-mono)">${fmt(val, 1)}</text>`;
        }
      });
    });

    svg += `</svg>`;
    container.innerHTML = svg;
    legend.innerHTML = workloads
      .map((w) => `<span class="legend-item"><span class="legend-dot" style="background:${w.color}"></span>${w.label} tok/s</span>`)
      .join("");
    bindTooltips(container);
  }

  function renderLineChart(container, legend, runs, cfg) {
    const W = 940;
    const H = 310;
    const padL = 68;
    const padR = 32;
    const padT = 22;
    const padB = 38;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const allVals = runs.flatMap((r) => cfg.xKeys.map((k) => cfg.getVal(r, k))).filter((v) => v !== null);
    const maxV = Math.max(...allVals, 10);
    const niceMax = maxV > 1000 ? Math.ceil(maxV / 1000) * 1000 : Math.ceil(maxV / 50) * 50;

    const xAt = (i) => padL + (i / Math.max(1, cfg.xKeys.length - 1)) * plotW;
    const yAt = (v) => padT + plotH - (v / niceMax) * plotH;

    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:100%;display:block">`;
    for (let i = 0; i <= 4; i++) {
      const val = (niceMax / 4) * i;
      const y = yAt(val);
      svg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--border)" stroke-dasharray="${i === 0 ? "" : "3,4"}" />`;
      svg += `<text x="${padL - 10}" y="${y + 4}" text-anchor="end" fill="var(--text-dim)" font-size="11" font-family="var(--font-mono)">${cfg.formatY(val)}</text>`;
    }

    cfg.xLabels.forEach((lbl, i) => {
      const x = xAt(i);
      svg += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + plotH}" stroke="var(--border)" opacity="0.45" />`;
      svg += `<text x="${x}" y="${H - 12}" text-anchor="middle" fill="var(--text-muted)" font-size="12" font-family="var(--font-mono)">${lbl}</text>`;
    });

    runs.forEach((r) => {
      const pts = [];
      cfg.xKeys.forEach((k, i) => {
        const v = cfg.getVal(r, k);
        if (v !== null) pts.push({ i, k, label: cfg.xLabels[i], v, x: xAt(i), y: yAt(v) });
      });
      if (!pts.length) return;
      const c = colorFor(r);
      const d = pts.map((p, idx) => `${idx === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
      svg += `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.92" />`;
      pts.forEach((p) => {
        const tip = `<strong>${r.engine_display}</strong> (${r.fidelity})<br>${r.model_display}<br>${p.label}: <span class='mono'>${fmt(p.v, 1)} ${cfg.unit}</span>`;
        svg += `<circle class="chart-hit" data-tip="${esc(tip)}" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="${c}" stroke="var(--bg-elevated-solid)" stroke-width="2" />`;
      });
    });

    svg += `</svg>`;
    container.innerHTML = svg;
    legend.innerHTML = runs
      .map((r) => {
        const lbl = state.family === "all" ? `${r.engine_display} · ${r.model_display}` : r.engine_display;
        return `<span class="legend-item"><span class="legend-dot" style="background:${colorFor(r)}"></span>${esc(lbl)}</span>`;
      })
      .join("");
    bindTooltips(container);
  }

  function renderC4Chart(container, legend, runs) {
    const valid = runs.filter((r) => r.metrics.c4?.median_wall_s != null);
    const sorted = [...valid].sort((a, b) => a.metrics.c4.median_wall_s - b.metrics.c4.median_wall_s);
    const rowH = 38;
    const padL = 235;
    const padR = 138;
    const padT = 16;
    const padB = 28;
    const W = 940;
    const H = padT + sorted.length * rowH + padB;
    const plotW = W - padL - padR;

    const maxV = Math.max(...sorted.map((r) => r.metrics.c4.median_wall_s), 10);
    const niceMax = Math.ceil(maxV / 10) * 10;

    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:100%;display:block">`;
    for (let i = 0; i <= 4; i++) {
      const val = (niceMax / 4) * i;
      const x = padL + (val / niceMax) * plotW;
      svg += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${H - padB}" stroke="var(--border)" stroke-dasharray="${i === 0 ? "" : "3,4"}" />`;
      svg += `<text x="${x}" y="${H - 8}" text-anchor="middle" fill="var(--text-dim)" font-size="11" font-family="var(--font-mono)">${Math.round(val)}s</text>`;
    }

    sorted.forEach((r, idx) => {
      const y0 = padT + idx * rowH;
      const wall = r.metrics.c4.median_wall_s;
      const gap = r.metrics.c4.max_gap_s;
      const inc = !r.metrics.c4.all_complete;
      const c = colorFor(r);
      const label = state.family === "all" ? `${r.engine_display} (${r.model_display})` : r.engine_display;
      const shortLabel = label.length > 30 ? label.slice(0, 29) + "…" : label;
      const barW = Math.max(4, (wall / niceMax) * plotW);

      const tip = `<strong>${r.engine_display}</strong><br>Median wall: <span class='mono'>${fmt(wall, 2)} s</span><br>Worst visible stall gap: <span class='mono'>${fmt(gap, 2)} s</span>${inc ? "<br><em>Incomplete visible stream on measured rounds</em>" : ""}`;
      svg += `<text x="${padL - 12}" y="${y0 + 21}" text-anchor="end" fill="var(--text)" font-size="12" font-weight="600">${esc(shortLabel)}</text>`;
      svg += `<rect class="chart-hit" data-tip="${esc(tip)}" x="${padL}" y="${y0 + 7}" width="${barW}" height="20" rx="5" fill="${c}" opacity="${inc ? "0.55" : "0.9"}" />`;
      svg += `<text x="${padL + barW + 8}" y="${y0 + 21}" fill="var(--text-muted)" font-size="11.5" font-family="var(--font-mono)">${fmt(wall, 2)}s${inc ? "*" : ""} <tspan fill="var(--text-dim)">(gap ${fmt(gap, 2)}s)</tspan></text>`;
    });

    svg += `</svg>`;
    container.innerHTML = svg;
    legend.innerHTML = `<span class="legend-item">Sorted fastest to slowest · shorter bar = faster completion of 4 staggered 16K-token streams</span>`;
    bindTooltips(container);
  }

  function bindTooltips(container) {
    container.querySelectorAll(".chart-hit").forEach((el) => {
      el.style.cursor = "pointer";
      el.addEventListener("mousemove", (e) => showTooltip(e, el.dataset.tip));
      el.addEventListener("mouseleave", hideTooltip);
    });
  }

  /* ---------------- Detail Drawer ---------------- */

  function openDrawer(r) {
    const m = r.metrics;
    const app = r.appliance || {};
    $("drawerEyebrow").textContent = `${r.model_family} · ${r.date} · SUITE ${r.suite}`;
    $("drawerTitle").textContent = `${r.engine_display} — ${r.model_display}`;
    $("drawerSub").textContent = `${r.hardware_short} · ${r.precision_short} · effort=${r.effort}`;

    const sections = [];

    // SparkIndex + Fidelity hero card
    sections.push(`<div class="drawer-score-card">
      ${renderRingSvg(r.composite.total, colorFor(r), 76)}
      <div style="display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          ${fidelityBadge(r, true)}
          ${m.cold_cache_verified ? `<span class="badge-verified-sm">Cold Cache ✓</span>` : ""}
        </div>
        <div class="pillar-list">
          ${PILLARS.map(
            (p) => `<div class="pillar-mini">
            <div class="pillar-mini-k">${p.label.split(" ")[0]}</div>
            <div class="pillar-mini-v" style="color:${p.color}">${fmt(r.composite.pillars[p.key], 1)}<span style="font-size:0.65rem;color:var(--text-dim)">/${p.max}</span></div>
          </div>`
          ).join("")}
        </div>
      </div>
    </div>`);

    if (r.notes || r.quality_note) {
      sections.push(`<div class="note-box">
        ${r.notes ? `<div>${esc(r.notes)}</div>` : ""}
        ${r.quality_note ? `<div style="margin-top:6px"><strong>Quality disclosure:</strong> ${esc(r.quality_note)}</div>` : ""}
      </div>`);
    }

    const links = [];
    if (r.card_url) {
      links.push(`<a class="btn btn-ghost" href="${esc(r.card_url)}" target="_blank" rel="noopener">View Scorecard (CARD.md) ↗</a>`);
    }
    if (r.source_url) {
      links.push(`<a class="btn btn-ghost" href="${esc(r.source_url)}" target="_blank" rel="noopener">Source Repo &amp; Receipts ↗</a>`);
    }
    links.push(`<a class="btn btn-ghost" href="https://github.com/Enntity/sparkmodelbench/tree/main/leaderboard/runs/${esc(r.id)}" target="_blank" rel="noopener">Raw result.json ↗</a>`);
    sections.push(`<div class="drawer-links">${links.join("")}</div>`);

    if (m.quality.tasks.length) {
      sections.push(`<div class="drawer-section">
        <h3>RigMark Quality (${m.quality.passed}/${m.quality.total}${m.quality.has_footnote ? "*" : ""} passed · ${fmt(m.quality.total_wall_s, 1)} s total)</h3>
        <table class="sub-table">
          <thead><tr><th>Task</th><th>Passed</th><th>Finished</th><th class="num">Seconds</th><th class="num">Output tokens</th></tr></thead>
          <tbody>
            ${m.quality.tasks
              .map(
                (t) => `<tr>
              <td class="mono">${esc(t.task)}</td>
              <td><span class="badge ${t.passed ? "badge-pass" : "badge-fail"}">${t.passed ? "Pass" : "Fail"}</span></td>
              <td>${t.finished ? "Yes" : esc(t.failure || "No")}</td>
              <td class="num">${fmt(t.wall_s, 2)}</td>
              <td class="num">${fmtInt(t.tokens)}</td>
            </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`);
    }

    const decRows = ["code", "prose", "structured"].filter((k) => m.decode[k]);
    if (decRows.length) {
      sections.push(`<div class="drawer-section">
        <h3>RigMark Decode (median of 5 samples)</h3>
        <table class="sub-table">
          <thead><tr><th>Workload</th><th class="num">Tok/s</th><th class="num">Last output (s)</th><th class="num">Median tokens</th><th class="num">Gates</th></tr></thead>
          <tbody>
            ${decRows
              .map((k) => {
                const d = m.decode[k];
                return `<tr>
                  <td>${k}</td>
                  <td class="num">${fmt(d.tokens_s, 2)}</td>
                  <td class="num">${fmt(d.last_s, 2)}</td>
                  <td class="num">${fmtInt(d.output_tokens)}</td>
                  <td class="num">${d.gate_passed}/${d.gate_total}</td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>`);
    }

    const pfKeys = Object.keys(m.prefill).sort((a, b) => Number(a) - Number(b));
    if (pfKeys.length) {
      sections.push(`<div class="drawer-section">
        <h3>RigMark Prefill (Cold vs Immediate Replay)</h3>
        <table class="sub-table">
          <thead><tr><th class="num">Prompt</th><th class="num">Cold TTFT (s)</th><th class="num">Cold tok/s</th><th class="num">Replay TTFT (s)</th><th class="num">Replay tok/s</th><th>Cold cache</th></tr></thead>
          <tbody>
            ${pfKeys
              .map((k) => {
                const p = m.prefill[k];
                if (p.skip) {
                  return `<tr><td class="num">${fmtInt(k)}</td><td colspan="5" style="color:var(--text-dim)">Skipped: ${esc(p.skip)}</td></tr>`;
                }
                return `<tr>
                  <td class="num">${fmtInt(k)}</td>
                  <td class="num">${fmt(p.cold_ttft_s, 2)}</td>
                  <td class="num">${fmt(p.cold_tokens_s, 1)}</td>
                  <td class="num">${fmt(p.replay_ttft_s, 3)}</td>
                  <td class="num">${fmtInt(p.replay_tokens_s)}</td>
                  <td>${p.cold_cache_verified ? `<span class="badge-verified-sm">0 cached ✓</span>` : `<span class="badge badge-partial">unverified</span>`}</td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>`);
    } else if (r.errors?.prefill) {
      sections.push(`<div class="drawer-section">
        <h3>RigMark Prefill</h3>
        <div class="note-box">Harness error on prefill lane: <code>${esc(r.errors.prefill)}</code></div>
      </div>`);
    }

    if (m.c4?.rounds?.length) {
      sections.push(`<div class="drawer-section">
        <h3>Staggered C4 (4×16K arrivals, 1s apart · median ${fmt(m.c4.median_wall_s, 2)} s)</h3>
        <table class="sub-table">
          <thead><tr><th>Round</th><th class="num">Wall (s)</th><th>Stream TTFTs (s)</th><th class="num">Max gap (s)</th><th>Complete</th></tr></thead>
          <tbody>
            ${m.c4.rounds
              .map(
                (rd) => `<tr>
              <td class="mono">${esc(rd.round)}</td>
              <td class="num">${fmt(rd.wall_s, 2)}</td>
              <td class="mono">${rd.ttfts_s.map((t) => fmt(t, 2)).join(", ")}</td>
              <td class="num">${fmt(rd.max_gap_s, 2)}</td>
              <td><span class="badge ${rd.complete ? "badge-pass" : "badge-partial"}">${rd.complete ? "4/4" : "Partial"}</span></td>
            </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`);
    }

    const concKeys = Object.keys(m.concurrency).sort((a, b) => Number(a) - Number(b));
    if (concKeys.length) {
      sections.push(`<div class="drawer-section">
        <h3>RigMark Concurrency (short code, 256 out, median of 3 rounds)</h3>
        <table class="sub-table">
          <thead><tr><th class="num">Requests</th><th class="num">Aggregate tok/s</th><th class="num">Per-stream tok/s</th><th class="num">Per-stream TTFT (s)</th></tr></thead>
          <tbody>
            ${concKeys
              .map((k) => {
                const c = m.concurrency[k];
                return `<tr>
                  <td class="num">C${esc(k)}</td>
                  <td class="num">${fmt(c.aggregate_tokens_s, 2)}</td>
                  <td class="num">${fmt(c.stream_tokens_s, 2)}</td>
                  <td class="num">${fmt(c.stream_ttft_s, 2)}</td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>`);
    }

    const metaFields = [
      ["Hardware", app.hardware],
      ["Topology", app.topology],
      ["Model Checkpoint", app.model],
      ["Model Revision", app.model_revision],
      ["Context Limit", app.context_limit ? fmtInt(app.context_limit) : null],
      ["KV Cache Dtype", app.kv_cache_dtype],
      ["Serving Engine", app.serving_engine, true],
      ["Serving Image", app.serving_image, true],
      ["Quantisation", app.quantisation, true],
      ["Drafter / Speculation", app.drafter, true],
      ["Scheduler / Profile", app.scheduler, true],
    ].filter(([, v]) => v);

    sections.push(`<div class="drawer-section">
      <h3>Hardware &amp; Serving Stack Disclosure</h3>
      <div class="meta-grid">
        ${metaFields
          .map(
            ([k, v, full]) => `<div class="meta-item ${full ? "full" : ""}">
          <div class="meta-k">${esc(k)}</div>
          <div class="meta-v">${esc(v)}</div>
        </div>`
          )
          .join("")}
      </div>
    </div>`);

    $("drawerBody").innerHTML = sections.join("");
    $("drawerBackdrop").hidden = false;
    $("detailDrawer").classList.add("open");
    $("detailDrawer").setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    $("detailDrawer").classList.remove("open");
    $("detailDrawer").setAttribute("aria-hidden", "true");
    $("drawerBackdrop").hidden = true;
    document.body.style.overflow = "";
  }

  function initTheme() {
    const saved = localStorage.getItem("smb-theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.dataset.theme = saved;
    }
    $("themeToggle").addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("smb-theme", next);
    });
  }

  function render() {
    const runs = filteredRuns();
    renderPodium(runs);
    renderChart(runs);
    renderTable(runs);
  }

  async function boot() {
    initTheme();
    $("drawerClose").addEventListener("click", closeDrawer);
    $("drawerBackdrop").addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });

    try {
      const res = await fetch("data/leaderboard.json");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      state.data = await res.json();
      assignColors(state.data.runs);
      initKPIs();
      initFilters();
      render();
    } catch (err) {
      $("tableBody").innerHTML = `<tr><td colspan="12" style="padding:36px;text-align:center;color:var(--red)">Failed to load leaderboard data: ${esc(err.message)}</td></tr>`;
    }
  }

  boot();
})();
