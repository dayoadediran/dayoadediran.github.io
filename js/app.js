/**
 * Main interactive controller for Adedayo Adediran's portfolio:
 * - Theme switcher (light / dark with system detection & persistence)
 * - Interactive Concentric Scope Navigator in Hero
 * - Living scroll-driven career spine + Horizon filter + Scale ribbon
 * - Architectural project cards with conceptual risk schematics
 * - Interactive Capability & Skill-to-Path tracer
 * - Executive Brief modal & scroll-spy navigation
 */

import { PROFILE, CAREER_STOPS, PROJECTS, SKILL_PILLARS } from "./data.js";
import { initDecisionLab } from "./decision-lab.js";

/* --------------------------------------------------------------------------
   1. Theme Management
   -------------------------------------------------------------------------- */
function initTheme() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const iconWrap = document.getElementById("theme-icon");

  const stored = localStorage.getItem("aa-theme");
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  let theme = stored || (prefersDark ? "dark" : "light");

  function applyTheme(next) {
    theme = next;
    root.setAttribute("data-theme", next);
    localStorage.setItem("aa-theme", next);
    if (toggleBtn) {
      toggleBtn.setAttribute(
        "aria-label",
        next === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
      toggleBtn.setAttribute(
        "title",
        next === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
    if (iconWrap) {
      iconWrap.innerHTML =
        next === "dark"
          ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`
          : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    }
  }

  applyTheme(theme);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      applyTheme(theme === "dark" ? "light" : "dark");
    });
  }
}

/* --------------------------------------------------------------------------
   2. Interactive Concentric Scale Navigator (Hero)
   -------------------------------------------------------------------------- */
function initScopeNavigator() {
  const svgWrap = document.getElementById("scope-svg-wrap");
  const listWrap = document.getElementById("scope-list");
  const previewMeta = document.getElementById("scope-preview-meta");
  const previewQ = document.getElementById("scope-preview-q");
  if (!svgWrap || !listWrap) return;

  let activeIdx = 3; // Present ("Fraud and credit risk strategy")

  // Draw 6 concentric rings bottom-anchored so expanding scope rises upward cleanly
  const cx = 110;
  const baseBottom = 212;
  const radii = [22, 37, 52, 68, 84, 100];

  const ringsSvg = [...CAREER_STOPS]
    .reverse()
    .map((stop, revIdx) => {
      const idx = CAREER_STOPS.length - 1 - revIdx;
      const r = radii[idx];
      const cy = baseBottom - r;
      const cls =
        stop.status === "n"
          ? "is-present"
          : stop.status === "f"
          ? "is-future"
          : "is-past";
      return `
        <circle
          class="scope-ring ${cls}"
          data-idx="${idx}"
          cx="${cx}"
          cy="${cy}"
          r="${r}"
          tabindex="0"
          role="button"
          aria-label="Jump to ${stop.title}: ${stop.scale}"
        />`;
    })
    .join("");

  const nodesSvg = CAREER_STOPS.map((stop, idx) => {
    const r = radii[idx];
    const topY = baseBottom - 2 * r;
    const isNow = stop.status === "n";
    return `
      <circle
        class="scope-node-dot"
        data-idx="${idx}"
        cx="${cx}"
        cy="${topY}"
        r="${isNow ? 5 : 3.2}"
        fill="${isNow ? "var(--gold)" : "var(--accent)"}"
        stroke="var(--bg-elevated)"
        stroke-width="1.6"
      />`;
  }).join("");

  svgWrap.innerHTML = `
    <svg class="scope-svg" viewBox="0 0 220 222" role="img" aria-label="Six concentric circles illustrating growing decision scope from a household to an economy">
      <line x1="${cx}" y1="10" x2="${cx}" y2="${baseBottom + 4}" stroke="var(--border)" stroke-width="1" stroke-dasharray="2 3"/>
      ${ringsSvg}
      ${nodesSvg}
      <text x="${cx}" y="220" text-anchor="middle" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="9.5" letter-spacing="0.06em">EXPANDING DECISION SCOPE</text>
    </svg>
  `;

  listWrap.innerHTML = CAREER_STOPS.map((stop, idx) => {
    const badge =
      stop.status === "n"
        ? `<span class="scope-badge scope-badge--now">Here</span>`
        : stop.status === "f"
        ? `<span class="scope-badge scope-badge--future">${stop.horizon === "Medium term" ? "3–5y" : "5y+"}</span>`
        : "";
    return `
      <a class="scope-item ${stop.status === "n" ? "is-present" : ""}" href="#${stop.id}" data-idx="${idx}">
        <span class="scope-item-num">${stop.index}</span>
        <span class="scope-item-main">
          <span class="scope-item-title">${stop.title}</span>
          <span class="scope-item-scale">${stop.scale}</span>
        </span>
        ${badge}
      </a>`;
  }).join("");

  function setFocus(idx) {
    activeIdx = idx;
    const stop = CAREER_STOPS[idx];
    svgWrap.querySelectorAll(".scope-ring").forEach((el) => {
      el.classList.toggle("is-hovered", Number(el.dataset.idx) === idx);
    });
    listWrap.querySelectorAll(".scope-item").forEach((el) => {
      el.classList.toggle("is-active", Number(el.dataset.idx) === idx);
    });
    previewMeta.innerHTML = `<span>${stop.index} / 06 · ${stop.period}</span><span>${stop.scale}</span>`;
    previewQ.textContent = `“${stop.ask}”`;
  }

  function jumpTo(idx) {
    const stop = CAREER_STOPS[idx];
    const target = document.getElementById(stop.id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  svgWrap.addEventListener("mouseover", (e) => {
    const el = e.target.closest("[data-idx]");
    if (el) setFocus(Number(el.dataset.idx));
  });
  svgWrap.addEventListener("click", (e) => {
    const el = e.target.closest("[data-idx]");
    if (el) jumpTo(Number(el.dataset.idx));
  });
  svgWrap.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const el = e.target.closest("[data-idx]");
      if (el) {
        e.preventDefault();
        jumpTo(Number(el.dataset.idx));
      }
    }
  });

  listWrap.addEventListener("mouseover", (e) => {
    const el = e.target.closest("[data-idx]");
    if (el) setFocus(Number(el.dataset.idx));
  });
  listWrap.addEventListener("focusin", (e) => {
    const el = e.target.closest("[data-idx]");
    if (el) setFocus(Number(el.dataset.idx));
  });

  setFocus(activeIdx);
}

/* --------------------------------------------------------------------------
   3. The Path — Living Scroll-Driven Spine, Scale Ribbon & Horizon Filter
   -------------------------------------------------------------------------- */
function initCareerPath() {
  const ribbonEl = document.getElementById("scale-ribbon");
  const spineEl = document.getElementById("spine-content");
  const filterBar = document.getElementById("horizon-filters");
  if (!spineEl || !ribbonEl) return;

  let activeFilter = "all";

  function renderRibbon() {
    ribbonEl.innerHTML = CAREER_STOPS.map((s) => {
      const matches = activeFilter === "all" || s.horizonKey === activeFilter;
      const dotPx = Math.round(s.dotSize * 0.32);
      return `
        <a class="scale-chip ${s.status === "n" ? "is-present" : ""} ${s.status === "f" ? "is-future" : ""} ${!matches ? "is-dimmed" : ""}" href="#${s.id}">
          <span class="scale-chip-top">
            <span>${s.index}</span>
            <span class="scale-chip-dot" style="width:${dotPx}px;height:${dotPx}px"></span>
          </span>
          <strong>${s.scaleShort}</strong>
          <small>${s.period}</small>
        </a>`;
    }).join("");
  }

  function renderSpine() {
    const filtered = CAREER_STOPS.filter(
      (s) => activeFilter === "all" || s.horizonKey === activeFilter
    );

    let html = "";
    let lastHorizon = "";

    filtered.forEach((s, idx) => {
      if (s.horizon !== lastHorizon) {
        const pillMod =
          s.status === "n"
            ? "horizon-pill--present"
            : s.status === "f"
            ? "horizon-pill--future"
            : "";
        const subText =
          s.horizon === "Present"
            ? "Current focus"
            : s.horizon === "Past"
            ? "Foundation & progression"
            : s.horizon === "Medium term"
            ? "Institutional scale"
            : "Closing the loop";
        html += `
          <div class="horizon-divider">
            <div class="horizon-label">
              <span class="horizon-pill ${pillMod}">${s.horizon}</span>
              <span class="horizon-sub">${subText}</span>
            </div>
          </div>`;
        lastHorizon = s.horizon;
      }

      const workHtml = s.work
        ? `<ul class="stop-work">${s.work.map((w) => `<li>${w}</li>`).join("")}</ul>`
        : "";

      const tagsHtml = s.relatedSkills
        ? `<div class="stop-skill-tags">${s.relatedSkills
            .map((t) => `<span class="mini-tag">${t}</span>`)
            .join("")}</div>`
        : "";

      html += `
        <article class="stop-row ${s.status === "n" ? "is-present" : ""} ${s.status === "f" ? "is-future" : ""}" id="${s.id}" data-horizon="${s.horizonKey}">
          <div class="stop-node-col">
            <div class="stop-node" style="width:${s.dotSize}px;height:${s.dotSize}px" aria-hidden="true">${s.index}</div>
          </div>
          <div class="stop-card">
            <div class="stop-meta">
              <span class="meta-period">${s.period}</span>
              <span class="meta-scale">Scale: ${s.scale.toLowerCase()}</span>
              ${s.status === "n" ? `<span class="meta-here">You are here</span>` : ""}
            </div>
            <p class="stop-ask">“${s.ask}”</p>
            <div class="stop-grid">
              <div>
                <h3 class="stop-title">${s.title}</h3>
                <div class="stop-org">${s.org}</div>
                <p class="stop-story">${s.story}</p>
                ${workHtml}
              </div>
              <aside class="stop-aside">
                <div class="lesson-box">
                  <span class="lesson-label">${s.lessonLabel}</span>
                  <p class="lesson-text">${s.lesson}</p>
                </div>
                ${tagsHtml}
              </aside>
            </div>
          </div>
        </article>`;

      // Show carry-forward bridge if next stop is visible or in full view
      if (s.carry && (activeFilter === "all" || idx < filtered.length - 1)) {
        const nextStop = CAREER_STOPS[CAREER_STOPS.indexOf(s) + 1];
        const isFutureBridge = nextStop && nextStop.status === "f";
        html += `
          <div class="bridge-row ${isFutureBridge ? "is-future" : ""}">
            <div class="bridge-marker-col"><div class="bridge-diamond" aria-hidden="true"></div></div>
            <div class="bridge-card">
              <span class="bridge-label">${s.carryLabel} →</span>
              <p class="bridge-text">${s.carry}</p>
            </div>
          </div>`;
      }
    });

    spineEl.innerHTML = html;
    observeStopReveals();
    updateSpineProgress();
  }

  function observeStopReveals() {
    const rows = spineEl.querySelectorAll(".stop-row");
    if (!("IntersectionObserver" in window)) {
      rows.forEach((r) => r.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 100px 0px" }
    );
    rows.forEach((r) => io.observe(r));
  }

  function updateSpineProgress() {
    const container = document.getElementById("spine-container");
    const fill = document.getElementById("spine-rail-fill");
    if (!container || !fill) return;
    const rect = container.getBoundingClientRect();
    const viewMid = window.innerHeight * 0.55;
    const pct = Math.max(0, Math.min(1, (viewMid - rect.top) / Math.max(1, rect.height)));
    fill.style.height = `${(pct * 100).toFixed(1)}%`;
  }

  if (filterBar) {
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      filterBar.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      renderRibbon();
      renderSpine();
    });
  }

  window.addEventListener("scroll", updateSpineProgress, { passive: true });
  renderRibbon();
  renderSpine();
}

/* --------------------------------------------------------------------------
   4. Projects Showcase & Capability Architecture
   -------------------------------------------------------------------------- */
function projectSchematicSvg(type) {
  if (type === "frontier") {
    return `
      <svg width="100%" height="76" viewBox="0 0 280 76" fill="none" aria-hidden="true">
        <path d="M12 66 C 58 60, 96 20, 148 20 C 198 20, 232 42, 268 58" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M12 66 C 58 60, 96 20, 148 20 C 198 20, 232 42, 268 58 L268 68 L12 68 Z" fill="var(--accent)" opacity="0.1"/>
        <line x1="146" y1="20" x2="146" y2="68" stroke="var(--gold)" stroke-width="1.4" stroke-dasharray="3 3"/>
        <circle cx="146" cy="20" r="4.2" fill="var(--gold)"/>
        <text x="160" y="16" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="9">Net value peak</text>
        <line x1="12" y1="68" x2="268" y2="68" stroke="var(--border-strong)"/>
      </svg>`;
  }
  if (type === "hazard") {
    return `
      <svg width="100%" height="76" viewBox="0 0 280 76" fill="none" aria-hidden="true">
        <path d="M12 66 C 50 56, 86 26, 155 20 C 205 16, 240 14, 268 13" stroke="var(--danger)" stroke-width="2" stroke-dasharray="4 3"/>
        <path d="M12 66 C 65 62, 130 50, 268 38" stroke="var(--accent)" stroke-width="2.2"/>
        <circle cx="88" cy="37" r="3.8" fill="var(--danger)"/>
        <text x="14" y="20" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="9">Early default cohort</text>
        <text x="172" y="59" fill="var(--accent)" font-family="var(--font-mono)" font-size="9">Post-cutoff book</text>
        <line x1="12" y1="68" x2="268" y2="68" stroke="var(--border-strong)"/>
      </svg>`;
  }
  return `
    <svg width="100%" height="76" viewBox="0 0 280 76" fill="none" aria-hidden="true">
      ${[14, 18, 22, 27, 34, 42, 51, 61]
        .map((h, i) => {
          const x = 18 + i * 31;
          const y = 68 - h;
          const fill = i >= 6 ? "var(--gold)" : "var(--accent)";
          return `<rect x="${x}" y="${y}" width="20" height="${h}" rx="3" fill="${fill}" opacity="${0.3 + i * 0.08}"/>`;
        })
        .join("")}
      <line x1="12" y1="68" x2="268" y2="68" stroke="var(--border-strong)"/>
      <text x="18" y="14" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="9">Risk decile PD separation</text>
    </svg>`;
}

function initProjectsAndToolkit() {
  const projEl = document.getElementById("projects-grid");
  const pillarsEl = document.getElementById("pillars-grid");
  const traceEl = document.getElementById("skill-trace");

  if (projEl) {
    projEl.innerHTML = PROJECTS.map(
      (p) => `
      <a class="project-card" href="${p.url}" target="_blank" rel="noopener noreferrer">
        <div class="project-visual">
          <span class="project-cat">${p.category}</span>
          ${projectSchematicSvg(p.visualType)}
        </div>
        <div class="project-body">
          <h3 class="project-title">${p.title}</h3>
          <div class="project-repo">${PROFILE.githubHandle}/${p.repo}</div>
          <p class="project-desc">${p.summary}</p>
          <div class="stop-skill-tags" style="margin-bottom:14px">
            ${p.tags.map((t) => `<span class="mini-tag">${t}</span>`).join("")}
          </div>
          <div class="project-footer">
            <span class="project-cta">
              View on GitHub
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>
            </span>
          </div>
        </div>
      </a>`
    ).join("");
  }

  if (pillarsEl && traceEl) {
    pillarsEl.innerHTML = SKILL_PILLARS.map(
      (pillar) => `
      <div class="pillar-card">
        <h4>${pillar.name}</h4>
        <p class="pillar-sub">${pillar.subtitle}</p>
        <div class="pillar-skills">
          ${pillar.skills
            .map(
              (sk) =>
                `<button type="button" class="skill-chip" data-skill="${sk}">${sk}</button>`
            )
            .join("")}
        </div>
      </div>`
    ).join("");

    let selectedSkill = null;

    function updateTrace(skillName) {
      selectedSkill = skillName;
      pillarsEl.querySelectorAll(".skill-chip").forEach((btn) => {
        btn.classList.toggle("is-selected", btn.dataset.skill === skillName);
      });

      // Highlight matching stops in the spine
      document.querySelectorAll(".stop-row").forEach((row) => {
        row.classList.remove("is-highlighted");
      });

      if (!skillName) {
        traceEl.innerHTML = `<span>Select any capability above to trace where it applies along <strong>The Path</strong>.</span>`;
        return;
      }

      const matchingStops = CAREER_STOPS.filter((s) =>
        (s.relatedSkills || []).includes(skillName)
      );
      matchingStops.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el) el.classList.add("is-highlighted");
      });

      traceEl.innerHTML = `
        <span><strong>${skillName}</strong> connects to ${matchingStops.length} ${matchingStops.length === 1 ? "stage" : "stages"} on the path:</span>
        <span class="skill-trace-links">
          ${matchingStops
            .map(
              (s) =>
                `<a class="trace-link" href="#${s.id}">${s.index} · ${s.title}</a>`
            )
            .join("")}
        </span>`;
    }

    pillarsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-skill]");
      if (!btn) return;
      const sk = btn.dataset.skill;
      updateTrace(selectedSkill === sk ? null : sk);
    });

    updateTrace(null);
  }
}

/* --------------------------------------------------------------------------
   5. Navigation, Scroll-Spy, Mobile Drawer & Executive Brief Modal
   -------------------------------------------------------------------------- */
function initChrome() {
  const progressBar = document.getElementById("reading-progress");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = ["top", "path", "lab", "projects", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    const docH =
      document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0;
    if (progressBar) progressBar.style.width = `${pct.toFixed(1)}%`;

    let currentId = "top";
    const offset = window.scrollY + 140;
    for (const sec of sections) {
      if (sec.offsetTop <= offset) currentId = sec.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === `#${currentId}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile Menu
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Executive Brief Modal
  const modal = document.getElementById("brief-modal");
  const openBtns = document.querySelectorAll("[data-open-brief]");
  const closeBtn = document.getElementById("close-brief");
  const printBtn = document.getElementById("print-brief");
  const briefRows = document.getElementById("brief-rows");

  if (briefRows) {
    briefRows.innerHTML = CAREER_STOPS.map(
      (s) => `
      <tr>
        <td>${s.period}</td>
        <td><strong>${s.title}</strong> · ${s.scale}<br><span style="color:var(--ink-muted);font-size:13px">${s.org}</span></td>
      </tr>`
    ).join("");
  }

  function setModal(open) {
    if (!modal) return;
    modal.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }

  openBtns.forEach((b) => b.addEventListener("click", () => setModal(true)));
  if (closeBtn) closeBtn.addEventListener("click", () => setModal(false));
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) setModal(false);
    });
  }
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      setModal(false);
      setTimeout(() => window.print(), 120);
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setModal(false);
  });
}

/* Boot */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initScopeNavigator();
  initCareerPath();
  initDecisionLab();
  initProjectsAndToolkit();
  initChrome();
});
