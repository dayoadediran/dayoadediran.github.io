/**
 * Interactive Risk Decision Economics Lab
 * Illustrative synthetic model demonstrating the two-sided cost of controls:
 * losses let through vs. good customers turned away (false-positive friction).
 */

import { DECISION_SCENARIOS } from "./data.js";

const SCORES = Array.from({ length: 101 }, (_, i) => i);
const N_EVENTS = 10000;

function gaussianPdf(x, mean, std) {
  const z = (x - mean) / std;
  return Math.exp(-0.5 * z * z) / (std * Math.sqrt(2 * Math.PI));
}

function buildNormalizedDensity(mean, std) {
  const raw = SCORES.map((s) => gaussianPdf(s, mean, std));
  const sum = raw.reduce((a, b) => a + b, 0);
  return raw.map((v) => v / sum);
}

function evaluatePolicy(scenario, stepUp, decline, pressure) {
  const pBad = Math.min(0.35, scenario.baseBadRate * pressure);
  const pGood = 1 - pBad;
  const fg = buildNormalizedDensity(scenario.goodMean, scenario.goodStd);
  const fb = buildNormalizedDensity(scenario.badMean, scenario.badStd);

  let gApprove = 0;
  let bApprove = 0;
  let gStep = 0;
  let bStep = 0;
  let gDecline = 0;
  let bDecline = 0;

  for (let s = 0; s <= 100; s++) {
    const g = pGood * fg[s];
    const b = pBad * fb[s];
    if (s < stepUp) {
      gApprove += g;
      bApprove += b;
    } else if (s < decline) {
      gStep += g;
      bStep += b;
    } else {
      gDecline += g;
      bDecline += b;
    }
  }

  const goodCompleted = gApprove + gStep * (1 - scenario.stepUpGoodDrop);
  const badSlipped = bApprove + bStep * (1 - scenario.stepUpBadCatch);
  const totalCompleted = goodCompleted + badSlipped;

  const grossRevenue = N_EVENTS * goodCompleted * scenario.goodRevenue;
  const expectedLoss = N_EVENTS * badSlipped * scenario.badLoss;
  const reviewCost = N_EVENTS * (gStep + bStep) * scenario.stepUpCost;
  const netContribution = grossRevenue - expectedLoss - reviewCost;

  const frictionCost =
    N_EVENTS * (gDecline + gStep * scenario.stepUpGoodDrop) * scenario.goodRevenue;
  const lossPrevented =
    N_EVENTS * (bDecline + bStep * scenario.stepUpBadCatch) * scenario.badLoss;

  const goodApprovalRate = pGood > 0 ? (goodCompleted / pGood) * 100 : 0;
  const residualBadBps =
    totalCompleted > 0 ? (badSlipped / totalCompleted) * 10000 : 0;
  const fraudCaptureRate =
    pBad > 0 ? ((bDecline + bStep * scenario.stepUpBadCatch) / pBad) * 100 : 0;

  const volApprove = (gApprove + bApprove) * 100;
  const volStep = (gStep + bStep) * 100;
  const volDecline = (gDecline + bDecline) * 100;

  return {
    fg,
    fb,
    pGood,
    pBad,
    grossRevenue,
    expectedLoss,
    reviewCost,
    netContribution,
    frictionCost,
    lossPrevented,
    goodApprovalRate,
    residualBadBps,
    fraudCaptureRate,
    volApprove,
    volStep,
    volDecline
  };
}

function findOptimalPolicy(scenario, pressure) {
  let best = { stepUp: 45, decline: 70, netContribution: -Infinity };
  for (let su = 20; su <= 85; su += 2) {
    for (let dec = su + 4; dec <= 96; dec += 2) {
      const res = evaluatePolicy(scenario, su, dec, pressure);
      if (res.netContribution > best.netContribution) {
        best = { stepUp: su, decline: dec, netContribution: res.netContribution };
      }
    }
  }
  // Fine polish around optimum
  const baseSu = best.stepUp;
  const baseDec = best.decline;
  for (let su = Math.max(15, baseSu - 2); su <= Math.min(90, baseSu + 2); su++) {
    for (
      let dec = Math.max(su + 2, baseDec - 2);
      dec <= Math.min(98, baseDec + 2);
      dec++
    ) {
      const res = evaluatePolicy(scenario, su, dec, pressure);
      if (res.netContribution > best.netContribution) {
        best = { stepUp: su, decline: dec, netContribution: res.netContribution };
      }
    }
  }
  return best;
}

function formatMoney(val) {
  const abs = Math.abs(val);
  const sign = val < 0 ? "-" : "";
  if (abs >= 1000000) {
    return `${sign}$${(abs / 1000000).toFixed(2)}M`;
  }
  if (abs >= 1000) {
    return `${sign}$${(abs / 1000).toFixed(1)}k`;
  }
  return `${sign}$${Math.round(abs)}`;
}

function renderDistributionSvg(container, evalData, stepUp, decline) {
  const W = 460;
  const H = 212;
  const pad = { top: 26, right: 16, bottom: 28, left: 16 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  // Plot conditional shapes normalized to equal peak height so both densities are legible
  const maxGood = Math.max(...evalData.fg);
  const maxBad = Math.max(...evalData.fb);

  const xOf = (s) => pad.left + (s / 100) * plotW;
  const yOf = (normVal) => pad.top + plotH - normVal * (plotH - 12);

  const goodPts = SCORES.map(
    (s) => `${xOf(s).toFixed(1)},${yOf(evalData.fg[s] / maxGood).toFixed(1)}`
  ).join(" ");
  const badPts = SCORES.map(
    (s) => `${xOf(s).toFixed(1)},${yOf(evalData.fb[s] / maxBad).toFixed(1)}`
  ).join(" ");

  const baselineY = pad.top + plotH;
  const goodArea = `${xOf(0).toFixed(1)},${baselineY} ${goodPts} ${xOf(100).toFixed(1)},${baselineY}`;
  const badArea = `${xOf(0).toFixed(1)},${baselineY} ${badPts} ${xOf(100).toFixed(1)},${baselineY}`;

  const xStep = xOf(stepUp);
  const xDec = xOf(decline);
  const tight = xDec - xStep < 92;

  const stepLabelX = tight ? Math.max(pad.left + 64, xStep - 7) : Math.min(W - 56, Math.max(40, xStep));
  const stepAnchor = tight ? "end" : "middle";

  const decLabelX = tight ? Math.min(W - pad.right - 64, xDec + 7) : Math.min(W - 44, Math.max(xStep + 56, xDec));
  const decAnchor = tight ? "start" : "middle";

  const ticks = [0, 25, 50, 75, 100]
    .map(
      (t) => `
      <line x1="${xOf(t)}" y1="${baselineY}" x2="${xOf(t)}" y2="${baselineY + 4}" stroke="var(--border-strong)" stroke-width="1"/>
      <text x="${xOf(t)}" y="${H - 6}" text-anchor="middle" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="10">${t}</text>`
    )
    .join("");

  container.innerHTML = `
    <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Good customer vs bad event risk score distributions with approve, step-up, and decline zones">
      <!-- Policy zone shading -->
      <rect x="${xOf(0)}" y="${pad.top}" width="${Math.max(0, xStep - xOf(0))}" height="${plotH}" fill="var(--accent)" opacity="0.06"/>
      <rect x="${xStep}" y="${pad.top}" width="${Math.max(0, xDec - xStep)}" height="${plotH}" fill="var(--gold)" opacity="0.09"/>
      <rect x="${xDec}" y="${pad.top}" width="${Math.max(0, xOf(100) - xDec)}" height="${plotH}" fill="var(--danger)" opacity="0.08"/>

      <!-- Horizontal guide lines -->
      <line x1="${pad.left}" y1="${pad.top + plotH * 0.5}" x2="${W - pad.right}" y2="${pad.top + plotH * 0.5}" stroke="var(--border)" stroke-dasharray="3 3"/>
      <line x1="${pad.left}" y1="${baselineY}" x2="${W - pad.right}" y2="${baselineY}" stroke="var(--border-strong)"/>

      <!-- Curves -->
      <polygon points="${goodArea}" fill="var(--accent)" opacity="0.18"/>
      <polyline points="${goodPts}" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linejoin="round"/>

      <polygon points="${badArea}" fill="var(--danger)" opacity="0.16"/>
      <polyline points="${badPts}" fill="none" stroke="var(--danger)" stroke-width="2.2" stroke-linejoin="round"/>

      <!-- Threshold Markers -->
      <line x1="${xStep}" y1="${pad.top}" x2="${xStep}" y2="${baselineY}" stroke="var(--gold)" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="${xStep}" cy="${pad.top + 3}" r="3.5" fill="var(--gold)"/>
      <text x="${stepLabelX}" y="${pad.top - 8}" text-anchor="${stepAnchor}" fill="var(--gold)" font-family="var(--font-mono)" font-size="10" font-weight="600">Step-up ${stepUp}</text>

      <line x1="${xDec}" y1="${pad.top}" x2="${xDec}" y2="${baselineY}" stroke="var(--danger)" stroke-width="2"/>
      <circle cx="${xDec}" cy="${pad.top + 3}" r="3.5" fill="var(--danger)"/>
      <text x="${decLabelX}" y="${pad.top - 8}" text-anchor="${decAnchor}" fill="var(--danger)" font-family="var(--font-mono)" font-size="10" font-weight="600">Decline ${decline}</text>

      <!-- Zone Micro-labels -->
      <text x="${pad.left + 6}" y="${pad.top + 18}" fill="var(--accent)" font-family="var(--font-mono)" font-size="9.5" opacity="0.9">Good density</text>
      <text x="${W - pad.right - 6}" y="${pad.top + 18}" text-anchor="end" fill="var(--danger)" font-family="var(--font-mono)" font-size="9.5" opacity="0.9">Risk density</text>

      ${ticks}
    </svg>
  `;
}

function renderFrontierSvg(container, scenario, stepUp, decline, pressure, optimal) {
  const W = 340;
  const H = 212;
  const pad = { top: 28, right: 16, bottom: 28, left: 16 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  // Sweep decline threshold from 24 to 96 to show the concave contribution frontier
  const gap = Math.max(4, decline - stepUp);
  const points = [];
  for (let d = 24; d <= 96; d += 2) {
    const su = Math.max(12, Math.min(d - 4, d - gap));
    const res = evaluatePolicy(scenario, su, d, pressure);
    points.push({ d, val: res.netContribution });
  }

  const currentEval = evaluatePolicy(scenario, stepUp, decline, pressure);
  const optEval = evaluatePolicy(scenario, optimal.stepUp, optimal.decline, pressure);

  const vals = points.map((p) => p.val).concat([currentEval.netContribution, optEval.netContribution]);
  const minV = Math.min(...vals);
  const maxV = Math.max(...vals);
  const span = Math.max(1, maxV - minV);

  const xOf = (d) => pad.left + ((d - 24) / (96 - 24)) * plotW;
  const yOf = (v) => pad.top + plotH - ((v - minV) / span) * (plotH - 12);

  const linePts = points
    .map((p) => `${xOf(p.d).toFixed(1)},${yOf(p.val).toFixed(1)}`)
    .join(" ");
  const baselineY = pad.top + plotH;
  const areaPts = `${xOf(24).toFixed(1)},${baselineY} ${linePts} ${xOf(96).toFixed(1)},${baselineY}`;

  const curX = xOf(Math.max(24, Math.min(96, decline)));
  const curY = yOf(currentEval.netContribution);

  const optX = xOf(Math.max(24, Math.min(96, optimal.decline)));
  const optY = yOf(optEval.netContribution);

  const ticks = [30, 50, 70, 90]
    .map(
      (t) => `
      <line x1="${xOf(t)}" y1="${baselineY}" x2="${xOf(t)}" y2="${baselineY + 4}" stroke="var(--border-strong)"/>
      <text x="${xOf(t)}" y="${H - 6}" text-anchor="middle" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="10">${t}</text>`
    )
    .join("");

  container.innerHTML = `
    <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Net portfolio contribution curve across decline cutoffs comparing current policy to optimal frontier">
      <line x1="${pad.left}" y1="${pad.top + plotH * 0.5}" x2="${W - pad.right}" y2="${pad.top + plotH * 0.5}" stroke="var(--border)" stroke-dasharray="3 3"/>
      <line x1="${pad.left}" y1="${baselineY}" x2="${W - pad.right}" y2="${baselineY}" stroke="var(--border-strong)"/>
      <polygon points="${areaPts}" fill="var(--accent)" opacity="0.12"/>
      <polyline points="${linePts}" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linejoin="round"/>

      <!-- Optimal point -->
      <line x1="${optX}" y1="${optY}" x2="${optX}" y2="${baselineY}" stroke="var(--gold)" stroke-width="1.4" stroke-dasharray="3 3"/>
      <circle cx="${optX}" cy="${optY}" r="5" fill="var(--gold)" stroke="var(--bg)" stroke-width="1.8"/>
      <text x="${Math.min(W - 56, Math.max(56, optX))}" y="${Math.max(15, optY - 10)}" text-anchor="middle" fill="var(--gold)" font-family="var(--font-mono)" font-size="10" font-weight="600">Peak ${formatMoney(optEval.netContribution)}</text>

      <!-- Current policy point -->
      <circle cx="${curX}" cy="${curY}" r="5.5" fill="var(--accent-bright)" stroke="var(--bg)" stroke-width="2"/>

      ${ticks}
    </svg>
  `;
}

function buildDiagnosis(evalData, optEval, stepUp, decline, optimal) {
  const gap = optEval.netContribution - evalData.netContribution;
  const pctGap =
    Math.abs(optEval.netContribution) > 1
      ? (gap / Math.abs(optEval.netContribution)) * 100
      : 0;

  if (pctGap <= 1.2) {
    return `Near the efficient frontier: your policy captures ${evalData.fraudCaptureRate.toFixed(0)}% of risk while approving ${evalData.goodApprovalRate.toFixed(1)}% of good customers, within ~${pctGap.toFixed(1)}% of optimal net contribution.`;
  }
  if (decline < optimal.decline - 4) {
    return `Over-controlling: declining at score ${decline} creates ${formatMoney(evalData.frictionCost)} in false-positive customer friction. Raising the hard decline cutoff toward ${optimal.decline} recovers roughly ${formatMoney(gap)} per 10k events.`;
  }
  if (decline > optimal.decline + 4) {
    return `Under-controlling: letting risk pass up to score ${decline} leaves ${formatMoney(evalData.expectedLoss)} in expected loss on the table. Tightening cutoffs toward step-up ${optimal.stepUp} and decline ${optimal.decline} adds ${formatMoney(gap)} in net value.`;
  }
  if (stepUp < optimal.stepUp - 4) {
    return `Excess step-up friction: routing too many low-risk customers into verification increases drop-off. Raising the step-up cutoff toward ${optimal.stepUp} improves net contribution by ${formatMoney(gap)}.`;
  }
  return `Step-up band can do more work: shifting the step-up cutoff toward ${optimal.stepUp} intercepts high-risk volume before hard decline and lifts net contribution by ${formatMoney(gap)}.`;
}

export function initDecisionLab() {
  const root = document.getElementById("decision-lab");
  if (!root) return;

  let activeKey = "transfers";
  let stepUp = DECISION_SCENARIOS[activeKey].defaultStepUp;
  let decline = DECISION_SCENARIOS[activeKey].defaultDecline;
  let pressure = 1.0;

  const tabsWrap = root.querySelector("#scenario-tabs");
  const optimizeBtn = root.querySelector("#optimize-btn");
  const descTag = root.querySelector("#scenario-tag");
  const descText = root.querySelector("#scenario-desc");

  const stepSlider = root.querySelector("#slider-stepup");
  const decSlider = root.querySelector("#slider-decline");
  const pressSlider = root.querySelector("#slider-pressure");

  const stepVal = root.querySelector("#val-stepup");
  const decVal = root.querySelector("#val-decline");
  const pressVal = root.querySelector("#val-pressure");

  const kpiLoss = root.querySelector("#kpi-loss");
  const kpiApproval = root.querySelector("#kpi-approval");
  const kpiFriction = root.querySelector("#kpi-friction");
  const kpiNet = root.querySelector("#kpi-net");
  const kpiNetSub = root.querySelector("#kpi-net-sub");

  const segApprove = root.querySelector("#seg-approve");
  const segStep = root.querySelector("#seg-stepup");
  const segDecline = root.querySelector("#seg-decline");
  const lblApprove = root.querySelector("#lbl-approve");
  const lblStep = root.querySelector("#lbl-stepup");
  const lblDecline = root.querySelector("#lbl-decline");

  const distChart = root.querySelector("#chart-distribution");
  const frontierChart = root.querySelector("#chart-frontier");
  const diagnosisText = root.querySelector("#diagnosis-text");
  const baseRateMeta = root.querySelector("#base-rate-meta");

  function renderTabs() {
    tabsWrap.innerHTML = Object.values(DECISION_SCENARIOS)
      .map(
        (sc) => `
        <button type="button" class="scenario-tab ${sc.id === activeKey ? "is-active" : ""}" data-scenario="${sc.id}">
          ${sc.label}
        </button>`
      )
      .join("");
  }

  function update() {
    const sc = DECISION_SCENARIOS[activeKey];
    if (stepUp > decline - 4) {
      stepUp = decline - 4;
      stepSlider.value = stepUp;
    }

    descTag.textContent = sc.tag;
    descText.textContent = sc.description;

    stepVal.textContent = `Score ≥ ${stepUp}`;
    decVal.textContent = `Score ≥ ${decline}`;
    pressVal.textContent = `${pressure.toFixed(1)}× (${(Math.min(0.35, sc.baseBadRate * pressure) * 100).toFixed(1)}% bad rate)`;

    const evalData = evaluatePolicy(sc, stepUp, decline, pressure);
    const optimal = findOptimalPolicy(sc, pressure);
    const optEval = evaluatePolicy(sc, optimal.stepUp, optimal.decline, pressure);

    kpiLoss.textContent = `${Math.round(evalData.residualBadBps)} bps`;
    kpiApproval.textContent = `${evalData.goodApprovalRate.toFixed(1)}%`;
    kpiFriction.textContent = formatMoney(evalData.frictionCost);
    kpiNet.textContent = formatMoney(evalData.netContribution);

    const deltaFromOpt = evalData.netContribution - optEval.netContribution;
    kpiNetSub.textContent =
      Math.abs(deltaFromOpt) < 800
        ? "At optimal frontier"
        : `${formatMoney(deltaFromOpt)} vs. optimal`;

    segApprove.style.width = `${evalData.volApprove.toFixed(1)}%`;
    segStep.style.width = `${evalData.volStep.toFixed(1)}%`;
    segDecline.style.width = `${evalData.volDecline.toFixed(1)}%`;

    lblApprove.textContent = `${evalData.volApprove.toFixed(1)}%`;
    lblStep.textContent = `${evalData.volStep.toFixed(1)}%`;
    lblDecline.textContent = `${evalData.volDecline.toFixed(1)}%`;

    baseRateMeta.textContent = `Capture: ${evalData.fraudCaptureRate.toFixed(0)}% of bad events`;

    renderDistributionSvg(distChart, evalData, stepUp, decline);
    renderFrontierSvg(frontierChart, sc, stepUp, decline, pressure, optimal);
    diagnosisText.textContent = buildDiagnosis(
      evalData,
      optEval,
      stepUp,
      decline,
      optimal
    );
  }

  tabsWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-scenario]");
    if (!btn) return;
    activeKey = btn.dataset.scenario;
    const sc = DECISION_SCENARIOS[activeKey];
    stepUp = sc.defaultStepUp;
    decline = sc.defaultDecline;
    pressure = 1.0;
    stepSlider.value = stepUp;
    decSlider.value = decline;
    pressSlider.value = pressure;
    renderTabs();
    update();
  });

  stepSlider.addEventListener("input", () => {
    stepUp = Number(stepSlider.value);
    if (stepUp >= decline - 4) {
      decline = Math.min(96, stepUp + 4);
      decSlider.value = decline;
    }
    update();
  });

  decSlider.addEventListener("input", () => {
    decline = Number(decSlider.value);
    if (decline <= stepUp + 4) {
      stepUp = Math.max(12, decline - 4);
      stepSlider.value = stepUp;
    }
    update();
  });

  pressSlider.addEventListener("input", () => {
    pressure = Number(pressSlider.value);
    update();
  });

  optimizeBtn.addEventListener("click", () => {
    const sc = DECISION_SCENARIOS[activeKey];
    const optimal = findOptimalPolicy(sc, pressure);
    stepUp = optimal.stepUp;
    decline = optimal.decline;
    stepSlider.value = stepUp;
    decSlider.value = decline;
    update();
  });

  renderTabs();
  stepSlider.value = stepUp;
  decSlider.value = decline;
  pressSlider.value = pressure;
  update();
}
