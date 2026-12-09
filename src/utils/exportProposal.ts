import {
  ACTION_PLAN,
  ALL_GAPS,
  AUDIT_SOURCES,
  COMPETITIVE_LANDSCAPE,
  EXECUTIVE_TOP_PROBLEMS,
  HEADLINE_SCENARIOS,
  NINETY_DAY_KPIS,
  PHASE_TIMELINE,
  PILLAR_RATINGS,
  PROJECTION_KPIS_BASE,
  PROJECTION_SERIES,
  PROPOSAL_META,
  RECOMMENDED_NEXT_STEPS,
  RISKS_AND_CAVEATS,
  SCENARIO_SEPARATORS,
  TWO_BRAND_PROFILES,
  VERIFY_BEFORE_ACTING,
  WORKING_STRENGTHS,
  ZAPACK_RETAINER_BREAKDOWN,
} from '../data/proposalData';

async function getLogoDataUri(): Promise<string> {
  try {
    const res = await fetch('/assets/aistudio/logo-zapack-linkedin-new_6e149cc7.png');
    if (!res.ok) throw new Error('Failed to fetch logo');
    const blob = await res.blob();
    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('FileReader error'));
      reader.readAsDataURL(blob);
    });
  } catch {
    return '';
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildInlineChartSvg(): string {
  const width = 760;
  const height = 310;
  const padL = 54;
  const padR = 72;
  const padT = 24;
  const padB = 40;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const xFor = (m: number) => padL + (m / 12) * plotW;
  const yFor = (val: number) => padT + plotH - (val / 700) * plotH;

  const pathFor = (key: 'ambitious' | 'base' | 'conservative' | 'stoppedAfterM6') =>
    PROJECTION_SERIES.map((pt, i) => `${i === 0 ? 'M' : 'L'}${xFor(pt.month).toFixed(1)},${yFor(pt[key]).toFixed(1)}`).join(' ');

  const gridYs = [0, 100, 200, 300, 400, 500, 600, 700];

  return `
    <svg viewBox="0 0 ${width} ${height}" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="display:block;font-family:'DM Sans',sans-serif;">
      <rect x="${padL}" y="${padT}" width="${xFor(6) - padL}" height="${plotH}" fill="#F4F4F6" />
      <text x="${padL + (xFor(6) - padL) / 2}" y="${padT + 16}" text-anchor="middle" font-size="11" fill="#52525B" font-weight="600">Months 1–6: SEO Programme Running</text>
      <text x="${xFor(6) + (xFor(12) - xFor(6)) / 2}" y="${padT + 16}" text-anchor="middle" font-size="11" fill="#52525B" font-weight="600">Months 7–12: Results Compound</text>
      ${gridYs
        .map(
          (y) => `
          <line x1="${padL}" y1="${yFor(y)}" x2="${xFor(12)}" y2="${yFor(y)}" stroke="#E4E4E7" stroke-width="1" />
          <text x="${padL - 8}" y="${yFor(y) + 4}" text-anchor="end" font-size="10" fill="#71717A">${y}</text>
        `
        )
        .join('')}
      ${Array.from({ length: 13 }, (_, m) => m)
        .map(
          (m) => `
          <text x="${xFor(m)}" y="${padT + plotH + 18}" text-anchor="middle" font-size="10" fill="#71717A">${m}</text>
        `
        )
        .join('')}
      <line x1="${xFor(6)}" y1="${padT}" x2="${xFor(6)}" y2="${padT + plotH}" stroke="#D4D4D8" stroke-dasharray="4 4" stroke-width="1" />
      <path d="${pathFor('stoppedAfterM6')}" fill="none" stroke="#52525B" stroke-width="2" stroke-dasharray="5 4" />
      <path d="${pathFor('conservative')}" fill="none" stroke="#D97706" stroke-width="2.5" />
      <path d="${pathFor('base')}" fill="none" stroke="#DC082C" stroke-width="3" />
      <path d="${pathFor('ambitious')}" fill="none" stroke="#059669" stroke-width="2.75" />

      <circle cx="${xFor(6)}" cy="${yFor(280)}" r="3.5" fill="#059669" />
      <text x="${xFor(6)}" y="${yFor(280) - 9}" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">×2.8</text>
      <circle cx="${xFor(6)}" cy="${yFor(200)}" r="3.5" fill="#DC082C" />
      <text x="${xFor(6)}" y="${yFor(200) - 9}" text-anchor="middle" font-size="10" font-weight="700" fill="#DC082C">×2.0</text>
      <circle cx="${xFor(6)}" cy="${yFor(140)}" r="3.5" fill="#D97706" />
      <text x="${xFor(6)}" y="${yFor(140) - 9}" text-anchor="middle" font-size="10" font-weight="700" fill="#D97706">×1.4</text>

      <circle cx="${xFor(12)}" cy="${yFor(650)}" r="4" fill="#059669" />
      <text x="${xFor(12) + 8}" y="${yFor(650) + 4}" font-size="11" font-weight="700" fill="#059669">×6.5 Ambitious</text>
      <circle cx="${xFor(12)}" cy="${yFor(400)}" r="4" fill="#DC082C" />
      <text x="${xFor(12) + 8}" y="${yFor(400) + 4}" font-size="11" font-weight="700" fill="#DC082C">×4.0 Base Case</text>
      <circle cx="${xFor(12)}" cy="${yFor(220)}" r="4" fill="#D97706" />
      <text x="${xFor(12) + 8}" y="${yFor(220) - 4}" font-size="10.5" font-weight="700" fill="#D97706">×2.2 Conservative</text>
      <circle cx="${xFor(12)}" cy="${yFor(210)}" r="3.5" fill="#52525B" />
      <text x="${xFor(12) + 8}" y="${yFor(210) + 10}" font-size="10" font-weight="600" fill="#52525B">×2.1 Stopped M6</text>
    </svg>
  `;
}

export async function downloadCompleteHtmlProposal(): Promise<void> {
  const logoUri = await getLogoDataUri();
  const logoHtml = logoUri
    ? `<img src="${logoUri}" alt="Zapack Logo" style="width:46px;height:46px;border-radius:999px;object-fit:contain;" />`
    : `<div style="width:44px;height:44px;border-radius:999px;border:2px solid #DC082C;display:flex;align-items:center;justify-content:center;font-weight:800;color:#DC082C;">Z</div>`;

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Zapack × Metrixra — Complete SEO, AEO & GEO Strategy Proposal</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: 'DM Sans', -apple-system, sans-serif; color: #0D0E12; background: #FFFFFF; line-height: 1.6; }
    h1, h2, h3, h4 { font-family: 'Plus Jakarta Sans', sans-serif; margin: 0; letter-spacing: -0.02em; }
    .mono { font-family: 'JetBrains Mono', monospace; font-variant-numeric: tabular-nums; }
    .container { max-width: 1080px; margin: 0 auto; padding: 40px 28px; }
    .header-bar { display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #0D0E12; padding-bottom: 18px; margin-bottom: 32px; }
    .brand-lockup { display: flex; align-items: center; gap: 14px; }
    .hero-box { background: #0D0E12; color: #FFFFFF; padding: 36px; border-radius: 10px; border-top: 5px solid #DC082C; margin-bottom: 28px; }
    .kicker { font-size: 12px; color: #A1A1AA; margin-bottom: 10px; }
    .hero-title { font-size: 34px; font-weight: 800; line-height: 1.15; margin-bottom: 14px; }
    .hero-sub { font-size: 15px; color: #D4D4D8; max-width: 780px; margin: 0; }
    .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 36px; }
    .kpi-card { border: 1px solid #E4E4E7; border-radius: 8px; padding: 16px; background: #FAFAFB; }
    .kpi-val { font-size: 24px; font-weight: 700; color: #0D0E12; }
    .kpi-lbl { font-size: 12px; color: #52525B; margin-top: 4px; }
    section { margin-top: 42px; padding-top: 26px; border-top: 1px solid #E4E4E7; }
    .sec-title { font-size: 22px; font-weight: 700; margin-bottom: 8px; }
    .sec-lead { font-size: 14px; color: #52525B; margin-bottom: 20px; max-width: 820px; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
    .card { border: 1px solid #E4E4E7; border-radius: 8px; padding: 20px; background: #FFFFFF; break-inside: avoid; }
    .card-muted { border: 1px solid #E4E4E7; border-radius: 8px; padding: 18px; background: #FAFAFB; break-inside: avoid; }
    table { width: 100%; border-collapse: collapse; font-size: 12.5px; margin-top: 12px; }
    th { background: #0D0E12; color: #FFFFFF; text-align: left; padding: 9px 10px; font-weight: 600; font-family: 'Plus Jakarta Sans', sans-serif; }
    td { border-bottom: 1px solid #E4E4E7; padding: 9px 10px; vertical-align: top; }
    tr:nth-child(even) td { background: #FAFAFB; }
    .red-accent { color: #DC082C; font-weight: 700; }
    .pricing-box { background: #0D0E12; color: #FFFFFF; padding: 30px; border-radius: 10px; border-top: 4px solid #DC082C; }
    ul { margin: 8px 0 0 18px; padding: 0; }
    li { margin-bottom: 6px; font-size: 13px; }
    @media print {
      body { font-size: 10pt; }
      .container { padding: 12px; max-width: 100%; }
      section { break-inside: auto; }
      .page-break { break-before: page; }
    }
    @media (max-width: 760px) {
      .kpi-grid, .grid-2, .grid-3 { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header-bar">
      <div class="brand-lockup">
        ${logoHtml}
        <div>
          <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:19px;font-weight:800;">Zapack</div>
          <div style="font-size:12px;color:#52525B;">Search, Answer Engine & Generative Visibility Strategy</div>
        </div>
      </div>
      <div style="text-align:right;font-size:12px;color:#52525B;">
        <div><strong>Client:</strong> ${escapeHtml(PROPOSAL_META.client)}</div>
        <div><strong>Domain:</strong> ${escapeHtml(PROPOSAL_META.domain)}</div>
        <div><strong>Date:</strong> ${escapeHtml(PROPOSAL_META.preparedDate)}</div>
      </div>
    </div>

    <div class="hero-box">
      <div class="kicker">SEO-FIRST STRATEGIC PROPOSAL & FULL AUDIT REPORT · ZAPACK × METRIXRA</div>
      <h1 class="hero-title">India’s Primary Retail Data. Now Built to Lead Search and AI Answers.</h1>
      <p class="hero-sub">
        Metrix Research & Analytics owns SKU-level retail panel data across 660+ Indian towns that aggregators lack—yet clone domains, templated metadata, and thin report pages hand search rankings and LLM citations to competitors. With a major initial focus on SEO foundations, this complete proposal details Zapack's remediation roadmap, two-brand entity plan, and 12-month growth outlook.
      </p>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-val mono">40</div>
        <div class="kpi-lbl">Total Audit Gaps (10 Critical SEO, 13 Hygiene, 7 AEO, 10 GEO)</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val mono">34 URLs</div>
        <div class="kpi-lbl">Sitemap Audited (6 Deep-Sampled Templates)</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val mono" style="color:#DC082C;">×4.0 – ×6.5</div>
        <div class="kpi-lbl">12-Month Non-Brand Organic Clicks Outlook</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val mono">SEO-First</div>
        <div class="kpi-lbl">6-Month Core Programme Across Metrixra & Market Pulse</div>
      </div>
    </div>

    <section>
      <h2 class="sec-title">1. Executive Summary & Pillar Scorecard</h2>
      <p class="sec-lead">${escapeHtml(PROPOSAL_META.auditScope)}</p>
      <div class="grid-3" style="margin-bottom:20px;">
        ${PILLAR_RATINGS.map(
          (p) => `
          <div class="card">
            <div style="font-size:11px;color:#52525B;font-weight:600;">${escapeHtml(p.pillar)}</div>
            <div style="font-size:22px;font-weight:800;margin:6px 0;color:${p.severity === 'fair' ? '#B45309' : '#DC082C'};">${escapeHtml(p.rating)}</div>
            <div style="font-size:12.5px;color:#3F3F46;">${escapeHtml(p.oneLineReason)}</div>
          </div>`
        ).join('')}
      </div>
      <div class="grid-2">
        <div class="card-muted">
          <h3 style="font-size:15px;margin-bottom:10px;">Top 6 Problems in Order of Impact</h3>
          ${EXECUTIVE_TOP_PROBLEMS.map(
            (prob) => `
            <div style="margin-bottom:10px;font-size:12.5px;">
              <strong class="mono red-accent">${prob.rank}.</strong> <strong>${escapeHtml(prob.title)}:</strong> ${escapeHtml(prob.summary)}
            </div>`
          ).join('')}
        </div>
        <div class="card-muted">
          <h3 style="font-size:15px;margin-bottom:10px;">What Is Currently Working (7 Assets)</h3>
          <ul>
            ${WORKING_STRENGTHS.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
          </ul>
        </div>
      </div>
    </section>

    <section class="page-break">
      <h2 class="sec-title">2. Two-Brand Entity Architecture & Competitive Landscape</h2>
      <p class="sec-lead">Resolving collisions across both Metrix Research & Analytics (corporate brand) and Market Pulse (flagship product brand) while reclaiming category visibility from third-party aggregators and clone domains.</p>
      <div class="grid-2" style="margin-bottom:22px;">
        ${TWO_BRAND_PROFILES.map(
          (b) => `
          <div class="card">
            <div style="font-size:11px;color:#DC082C;font-weight:700;">${escapeHtml(b.legalOrProductLabel)}</div>
            <h3 style="font-size:19px;margin:4px 0 6px;">${escapeHtml(b.brandName)}</h3>
            <div class="mono" style="font-size:11.5px;color:#52525B;margin-bottom:10px;">${escapeHtml(b.domainOrPath)}</div>
            <p style="font-size:12.5px;margin:0 0 10px;"><strong>Role:</strong> ${escapeHtml(b.role)}</p>
            <p style="font-size:12.5px;margin:0 0 10px;"><strong>Core Strength:</strong> ${escapeHtml(b.coreStrength)}</p>
            <p style="font-size:12.5px;margin:0 0 10px;"><strong>Collisions:</strong> ${escapeHtml(b.keyCollisions.join(' · '))}</p>
            <p style="font-size:12.5px;margin:0 0 10px;"><strong>Growth Opportunity:</strong> ${escapeHtml(b.growthOpportunity)}</p>
            <p style="font-size:12.5px;margin:0;color:#DC082C;"><strong>Priority Action:</strong> ${escapeHtml(b.priorityAction)}</p>
          </div>`
        ).join('')}
      </div>
      <h3 style="font-size:16px;margin-bottom:8px;">Competitive & SERP Landscape Matrix</h3>
      <table>
        <thead>
          <tr><th>Competitor / Entity</th><th>Type</th><th>SERP & AI Impact</th><th>Why They Rank Today</th><th>Metrixra Primary-Data Edge</th></tr>
        </thead>
        <tbody>
          ${COMPETITIVE_LANDSCAPE.map(
            (c) => `
            <tr>
              <td><strong>${escapeHtml(c.name)}</strong></td>
              <td>${escapeHtml(c.type)}</td>
              <td>${escapeHtml(c.impactArea)}</td>
              <td>${escapeHtml(c.whyTheyRank)}</td>
              <td>${escapeHtml(c.metrixraEdge)}</td>
            </tr>`
          ).join('')}
        </tbody>
      </table>
    </section>

    <section class="page-break">
      <h2 class="sec-title">3. Complete SEO, AEO & GEO Gap Audit (All 40 Findings)</h2>
      <p class="sec-lead">Every technical, editorial, schema, and AI-retrieval finding from the audit along with concrete remediation specifications.</p>
      <table>
        <thead>
          <tr><th style="width:55px;">ID</th><th style="width:110px;">Pillar</th><th style="width:180px;">Gap</th><th>Evidence & Impact</th><th>Execution Fix</th></tr>
        </thead>
        <tbody>
          ${ALL_GAPS.map(
            (g) => `
            <tr>
              <td class="mono"><strong>${escapeHtml(g.id)}</strong></td>
              <td>${escapeHtml(g.category)}<br/><span style="font-size:11px;color:#52525B;">${escapeHtml(g.priority)}</span></td>
              <td><strong>${escapeHtml(g.title)}</strong></td>
              <td>${escapeHtml(g.evidence)}${g.whyItMatters ? `<br/><em style="color:#52525B;">Why it matters: ${escapeHtml(g.whyItMatters)}</em>` : ''}</td>
              <td>${escapeHtml(g.fix)}</td>
            </tr>`
          ).join('')}
        </tbody>
      </table>
    </section>

    <section class="page-break">
      <h2 class="sec-title">4. 12-Month Growth Projection & Trajectory</h2>
      <p class="sec-lead">Months 1–6 execute the full SEO, AEO & GEO programme; Months 7–12 sustain compounding gains through maintenance cadence. Baseline = 100 (today). Recalibrate after 60–90 days of Search Console & GA4 data.</p>
      <div class="card" style="margin-bottom:20px;">
        ${buildInlineChartSvg()}
      </div>
      <table>
        <thead>
          <tr><th>Scenario</th><th>Month 3</th><th>Month 6</th><th>Month 9</th><th>Month 12</th><th>Execution Assumption</th></tr>
        </thead>
        <tbody>
          ${HEADLINE_SCENARIOS.map(
            (s) => `
            <tr>
              <td><strong>${escapeHtml(s.scenario)}</strong></td>
              <td class="mono">${escapeHtml(s.m3)}</td>
              <td class="mono">${escapeHtml(s.m6)}</td>
              <td class="mono">${escapeHtml(s.m9)}</td>
              <td class="mono"><strong>${escapeHtml(s.m12)}</strong></td>
              <td>${escapeHtml(s.note)}</td>
            </tr>`
          ).join('')}
        </tbody>
      </table>

      <h3 style="font-size:16px;margin:24px 0 8px;">Base Case KPI Multipliers</h3>
      <table>
        <thead>
          <tr><th>KPI (Multiple of Baseline Unless Stated)</th><th>Month 3</th><th>Month 6</th><th>Month 9</th><th>Month 12</th><th>Confidence</th></tr>
        </thead>
        <tbody>
          ${PROJECTION_KPIS_BASE.map(
            (r) => `
            <tr>
              <td><strong>${escapeHtml(r.kpi)}</strong></td>
              <td class="mono">${escapeHtml(r.month3)}</td>
              <td class="mono">${escapeHtml(r.month6)}</td>
              <td class="mono">${escapeHtml(r.month9)}</td>
              <td class="mono"><strong>${escapeHtml(r.month12)}</strong></td>
              <td>${escapeHtml(r.confidence)}</td>
            </tr>`
          ).join('')}
        </tbody>
      </table>

      <h3 style="font-size:16px;margin:24px 0 8px;">What Separates the Scenarios</h3>
      <table>
        <thead>
          <tr><th>Execution Lever</th><th>Conservative</th><th>Base Case</th><th>Ambitious</th></tr>
        </thead>
        <tbody>
          ${SCENARIO_SEPARATORS.map(
            (r) => `
            <tr>
              <td><strong>${escapeHtml(r.lever)}</strong></td>
              <td>${escapeHtml(r.conservative)}</td>
              <td>${escapeHtml(r.base)}</td>
              <td>${escapeHtml(r.ambitious)}</td>
            </tr>`
          ).join('')}
        </tbody>
      </table>
    </section>

    <section class="page-break">
      <h2 class="sec-title">5. Prioritised Execution Roadmap, 90-Day KPIs & Verification</h2>
      <h3 style="font-size:16px;margin:12px 0 8px;">15-Step Prioritised Action Plan (Weeks 0–12)</h3>
      <table>
        <thead>
          <tr><th style="width:48px;">#</th><th style="width:170px;">Horizon</th><th>Action Item</th><th>Details</th><th style="width:70px;">Refs</th></tr>
        </thead>
        <tbody>
          ${ACTION_PLAN.map(
            (a) => `
            <tr>
              <td class="mono"><strong>${a.step}</strong></td>
              <td>${escapeHtml(a.horizon)}</td>
              <td><strong>${escapeHtml(a.title)}</strong></td>
              <td>${escapeHtml(a.detail)}</td>
              <td class="mono">${escapeHtml(a.refs)}</td>
            </tr>`
          ).join('')}
        </tbody>
      </table>

      <h3 style="font-size:16px;margin:24px 0 8px;">5-Phase 12-Month Progression</h3>
      <table>
        <thead>
          <tr><th style="width:120px;">Phase</th><th>Workstream</th><th>Expected Observable Outcome</th></tr>
        </thead>
        <tbody>
          ${PHASE_TIMELINE.map(
            (p) => `
            <tr>
              <td><strong>${escapeHtml(p.phase)}</strong><br/><span style="font-size:11px;color:#52525B;">${escapeHtml(p.title)}</span></td>
              <td>${escapeHtml(p.work)}</td>
              <td>${escapeHtml(p.whatYouShouldSee)}</td>
            </tr>`
          ).join('')}
        </tbody>
      </table>

      <h3 style="font-size:16px;margin:24px 0 8px;">90-Day Measurement KPIs</h3>
      <table>
        <thead>
          <tr><th>KPI</th><th>Current Baseline</th><th>90-Day Target</th></tr>
        </thead>
        <tbody>
          ${NINETY_DAY_KPIS.map(
            (k) => `
            <tr>
              <td><strong>${escapeHtml(k.kpi)}</strong></td>
              <td>${escapeHtml(k.baseline)}</td>
              <td><strong>${escapeHtml(k.target90Days)}</strong></td>
            </tr>`
          ).join('')}
        </tbody>
      </table>

      <div class="grid-2" style="margin-top:22px;">
        <div class="card-muted">
          <h3 style="font-size:15px;margin-bottom:8px;">Items to Verify Before Acting</h3>
          <ul>
            ${VERIFY_BEFORE_ACTING.map((v) => `<li>${escapeHtml(v)}</li>`).join('')}
          </ul>
        </div>
        <div class="card-muted">
          <h3 style="font-size:15px;margin-bottom:8px;">Risks, Caveats & Immediate Next Steps</h3>
          <ul>
            ${RISKS_AND_CAVEATS.map((r) => `<li><strong>${escapeHtml(r.title)}:</strong> ${escapeHtml(r.detail)}</li>`).join('')}
          </ul>
          <h4 style="font-size:13px;margin:14px 0 6px;">Recommended Next Steps</h4>
          <ul>
            ${RECOMMENDED_NEXT_STEPS.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}
          </ul>
        </div>
      </div>
    </section>

    <section class="page-break">
      <div class="pricing-box">
        <div style="font-size:12px;color:#A1A1AA;margin-bottom:8px;">COMMERCIAL PROPOSAL · ZAPACK AGENCY RETAINER</div>
        <h2 style="font-size:28px;font-weight:800;margin-bottom:6px;">${PROPOSAL_META.monthlyRetainerFormatted} <span style="font-size:15px;font-weight:500;color:#D4D4D8;">${PROPOSAL_META.currencyNote}</span></h2>
        <p style="font-size:14px;color:#D4D4D8;margin:0 0 14px;">
          Complete end-to-end SEO, AEO & GEO execution for Metrix Research & Analytics and Market Pulse. Core 6-Month Remediation & Authority Programme: <strong style="color:#FFFFFF;">${PROPOSAL_META.sixMonthTotalFormatted}</strong> (6 months × ${PROPOSAL_META.monthlyRetainerFormatted}/mo), transitioning cleanly into Months 7–12 compounding maintenance.
        </p>
        <div style="border:1px dashed #F59E0B;background:#291D0A;border-radius:8px;padding:12px 14px;margin-bottom:20px;font-size:12.5px;color:#FEF3C7;">
          <strong style="color:#FBBF24;">Note — Exclusions:</strong> Website development charges are not included in this monthly retainer. Any frontend/backend CMS coding or template development on metrixra.com is handled separately by your developer team or scoped separately.
        </div>
        <div class="grid-2">
          ${ZAPACK_RETAINER_BREAKDOWN.map(
            (b) => `
            <div style="border:1px solid #27272A;border-radius:8px;padding:16px;background:#18181B;">
              <div style="font-size:14px;font-weight:700;color:#FFFFFF;">${escapeHtml(b.pillar)}</div>
              <div style="font-size:11.5px;color:#FB7185;margin:3px 0 8px;">${escapeHtml(b.allocation)}</div>
              <ul style="color:#D4D4D8;">
                ${b.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
              </ul>
            </div>`
          ).join('')}
        </div>
      </div>

      <div style="margin-top:26px;font-size:12px;color:#52525B;">
        <strong>Sources & Audit Basis:</strong>
        <ul>
          ${AUDIT_SOURCES.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
        </ul>
      </div>
    </section>
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Zapack-Metrixra-SEO-AEO-GEO-Proposal.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadMarkdownProposal(): void {
  const lines: string[] = [
    `# Zapack × ${PROPOSAL_META.client} — SEO, AEO & GEO Strategy Proposal`,
    `**Prepared by:** Zapack  `,
    `**Client:** ${PROPOSAL_META.client} (${PROPOSAL_META.domain})  `,
    `**Date:** ${PROPOSAL_META.preparedDate}  `,
    `**Commercial Retainer:** ${PROPOSAL_META.monthlyRetainerFormatted} ${PROPOSAL_META.currencyNote} (${PROPOSAL_META.sixMonthTotalFormatted} for 6-month core programme)`,
    '',
    '---',
    '',
    '## 1. Executive Summary & Pillar Ratings',
    ...PILLAR_RATINGS.map((p) => `- **${p.pillar}: ${p.rating}** — ${p.oneLineReason}`),
    '',
    '### Top 6 Problems in Order of Impact',
    ...EXECUTIVE_TOP_PROBLEMS.map((p) => `${p.rank}. **${p.title}** — ${p.summary}`),
    '',
    '### What Is Currently Working',
    ...WORKING_STRENGTHS.map((s) => `- ${s}`),
    '',
    '## 2. Two-Brand Entity Architecture & Competitive Landscape',
    ...TWO_BRAND_PROFILES.flatMap((b) => [
      `### ${b.brandName} (${b.legalOrProductLabel})`,
      `- **Scope:** ${b.domainOrPath}`,
      `- **Core Strength:** ${b.coreStrength}`,
      `- **Collisions:** ${b.keyCollisions.join('; ')}`,
      `- **Growth Opportunity:** ${b.growthOpportunity}`,
      `- **Priority Action:** ${b.priorityAction}`,
      '',
    ]),
    '### Competitive & Clone Landscape',
    ...COMPETITIVE_LANDSCAPE.map((c) => `- **${c.name}** (${c.type}): ${c.impactArea} — Edge: ${c.metrixraEdge}`),
    '',
    '## 3. Complete Gap Audit (40 Findings)',
    ...ALL_GAPS.map((g) => `- **[${g.id} | ${g.category} | ${g.priority}] ${g.title}**: ${g.evidence} -> *Fix:* ${g.fix}`),
    '',
    '## 4. 12-Month Growth Projection',
    ...HEADLINE_SCENARIOS.map((s) => `- **${s.scenario}**: M3 ${s.m3} | M6 ${s.m6} | M9 ${s.m9} | M12 ${s.m12} — ${s.note}`),
    '',
    '## 5. Prioritised Action Plan (Weeks 0–12)',
    ...ACTION_PLAN.map((a) => `${a.step}. **[${a.horizon}] ${a.title}** (${a.refs}): ${a.detail}`),
    '',
    '## 6. Commercial Retainer Breakdown (₹45,000 / month)',
    '**Note:** Website development charges are not included in this monthly retainer.',
    '',
    ...ZAPACK_RETAINER_BREAKDOWN.flatMap((b) => [
      `### ${b.pillar} (${b.allocation})`,
      ...b.deliverables.map((d) => `- ${d}`),
      '',
    ]),
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Zapack-Metrixra-SEO-AEO-GEO-Proposal.md';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function triggerPrintProposal(): void {
  window.print();
}
