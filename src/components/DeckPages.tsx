import { useMemo, useState } from 'react';
import { Check, Download, FileText, Printer, Search } from 'lucide-react';
import {
  ACTION_PLAN,
  AEO_GAPS,
  ALL_GAPS,
  AUDIT_SOURCES,
  COMPETITIVE_LANDSCAPE,
  EXECUTIVE_TOP_PROBLEMS,
  GEO_GAPS,
  HEADLINE_SCENARIOS,
  NINETY_DAY_KPIS,
  PHASE_TIMELINE,
  PILLAR_RATINGS,
  PROJECTION_KPIS_BASE,
  PROPOSAL_META,
  RECOMMENDED_NEXT_STEPS,
  RISKS_AND_CAVEATS,
  SCENARIO_SEPARATORS,
  SEO_CRITICAL_GAPS,
  SEO_HYGIENE_GAPS,
  TWO_BRAND_PROFILES,
  VERIFY_BEFORE_ACTING,
  WORKING_STRENGTHS,
  ZAPACK_RETAINER_BREAKDOWN,
  type AuditGap,
} from '../data/proposalData';
import { ProjectionChart } from './ProjectionChart';

export interface DeckPageDef {
  id: string;
  title: string;
  group: 'Proposal' | 'Research';
  code: string;
  count?: string;
}

export const DECK_PAGES: DeckPageDef[] = [
  { id: 'overview', title: 'Overview', group: 'Proposal', code: '00' },
  { id: 'brief', title: 'Audit baseline', group: 'Proposal', code: '01' },
  { id: 'brands', title: 'Two brands & entity', group: 'Proposal', code: '02' },
  { id: 'category', title: 'Competitive landscape', group: 'Proposal', code: '03' },
  { id: 'strategy', title: 'SEO-first strategy', group: 'Proposal', code: '04' },
  { id: 'seo-tech', title: 'Technical SEO fixes', group: 'Proposal', code: '05', count: 'S1–S10' },
  { id: 'seo-content', title: 'Content & hygiene SEO', group: 'Proposal', code: '06', count: '15' },
  { id: 'aeo', title: 'AEO playbook', group: 'Proposal', code: '07', count: 'A1–A7' },
  { id: 'geo', title: 'GEO & AI citations', group: 'Proposal', code: '08', count: 'G1–G10' },
  { id: 'projections', title: '12-month outlook', group: 'Proposal', code: '09' },
  { id: 'roadmap', title: '90-day roadmap', group: 'Proposal', code: '10' },
  { id: 'unknowns', title: 'Gray areas & risks', group: 'Proposal', code: '11' },
  { id: 'engagement', title: 'Engagement & pricing', group: 'Proposal', code: '12' },
  { id: 'evidence', title: 'Evidence ledger', group: 'Research', code: 'R1', count: '40' },
];

interface DeckPagesProps {
  activeId: string;
  onNavigate: (id: string) => void;
  onOpenDownload: () => void;
  onDownloadHtml: () => void;
  onDownloadMarkdown: () => void;
  onPrintPdf: () => void;
  downloadSuccess: string | null;
}

function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <div>
      <div className="font-mono text-xs font-medium tracking-wider uppercase text-[#DC082C]">
        {eyebrow}
      </div>
      <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl text-balance">
        {title}
      </h1>
      {lead && <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-600 sm:text-base">{lead}</p>}
    </div>
  );
}

function Takeaway({ label = 'Takeaway', children }: { label?: string; children: React.ReactNode }) {
  return (
    <div className="deck-takeaway print-avoid-break">
      <div className="font-mono text-[11px] font-bold tracking-wider uppercase text-[#9F0720] mb-1">
        {label}
      </div>
      <div>{children}</div>
    </div>
  );
}

function NextLink({
  targetId,
  label,
  onNavigate,
}: {
  targetId: string;
  label: string;
  onNavigate: (id: string) => void;
}) {
  return (
    <a
      href={`#${targetId}`}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(targetId);
      }}
      className="deck-next no-print"
    >
      <span>{label}</span>
      <span className="font-mono text-[#DC082C]">→</span>
    </a>
  );
}

function HBar({
  label,
  valueLabel,
  pct,
  muted = false,
}: {
  label: string;
  valueLabel: string;
  pct: number;
  muted?: boolean;
}) {
  return (
    <div className="deck-hbar">
      <span className="truncate font-medium text-zinc-800" title={label}>
        {label}
      </span>
      <div className="trk">
        <i
          style={{
            width: `${Math.max(4, Math.min(100, pct))}%`,
            background: muted ? '#a1a1aa' : '#dc082c',
          }}
        />
      </div>
      <span className="font-mono text-right text-xs font-semibold text-zinc-700 tabular-nums">
        {valueLabel}
      </span>
    </div>
  );
}

export function DeckPages({
  activeId,
  onNavigate,
  onOpenDownload,
  onDownloadHtml,
  onDownloadMarkdown,
  onPrintPdf,
  downloadSuccess,
}: DeckPagesProps) {
  const [baselineClicks, setBaselineClicks] = useState<number>(500);
  const [ledgerFilter, setLedgerFilter] = useState<'ALL' | AuditGap['category']>('ALL');
  const [ledgerQuery, setLedgerQuery] = useState('');

  const safeBaseline = Number.isFinite(baselineClicks) && baselineClicks > 0 ? baselineClicks : 500;

  const filteredLedger = useMemo(() => {
    const base =
      ledgerFilter === 'ALL' ? ALL_GAPS : ALL_GAPS.filter((g) => g.category === ledgerFilter);
    const q = ledgerQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (g) =>
        g.id.toLowerCase().includes(q) ||
        g.title.toLowerCase().includes(q) ||
        g.evidence.toLowerCase().includes(q) ||
        g.fix.toLowerCase().includes(q)
    );
  }, [ledgerFilter, ledgerQuery]);

  const pageClass = (id: string) => `deck-page ${activeId === id ? 'on' : ''}`;

  return (
    <main className="min-w-0">
      {/* ==================== 00 OVERVIEW ==================== */}
      <section className={pageClass('overview')} id="overview">
        <div className="deck-cover">
          <div className="font-mono text-xs font-semibold tracking-wider uppercase text-[#FB7185]">
            Zapack × Metrix Research & Analytics · SEO-First Growth Proposal
          </div>
          <h1
            className="font-extrabold tracking-tight text-white text-balance"
            style={{ fontSize: 'clamp(28px, 4vw, 44px)', lineHeight: 1.08, maxWidth: '24ch' }}
          >
            India’s primary retail data. Now built to lead search and AI answers.
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            An SEO-first remediation, AEO, and GEO proposal for <strong className="text-white">metrixra.com</strong> and{' '}
            <strong className="text-white">Market Pulse</strong>. Fixing clone domains, duplicate metadata, missing H1s, and
            thin report pages first unlocks search visibility today and primary-source AI citations over Months 3–12.
          </p>

          <div className="deck-hooks">
            <div className="deck-hook">
              <span className="font-mono text-[11px] font-semibold tracking-wider uppercase text-[#FB7185]">
                Question 01 · SEO Focus
              </span>
              <div className="text-sm font-semibold text-white leading-snug">
                Why are clone domains and 5 aggregators outranking metrixra.com?
              </div>
              <a
                href="#seo-tech"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('seo-tech');
                }}
                className="mt-auto text-xs font-semibold text-[#FDA4AF] hover:text-white"
              >
                Technical SEO fixes →
              </a>
            </div>

            <div className="deck-hook">
              <span className="font-mono text-[11px] font-semibold tracking-wider uppercase text-[#FB7185]">
                Question 02 · Two Brands
              </span>
              <div className="text-sm font-semibold text-white leading-snug">
                How do Metrix Research & Analytics and Market Pulse separate and win?
              </div>
              <a
                href="#brands"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('brands');
                }}
                className="mt-auto text-xs font-semibold text-[#FDA4AF] hover:text-white"
              >
                Two-brand architecture →
              </a>
            </div>

            <div className="deck-hook">
              <span className="font-mono text-[11px] font-semibold tracking-wider uppercase text-[#FB7185]">
                Question 03 · 12-Month ROI
              </span>
              <div className="text-sm font-semibold text-white leading-snug">
                What compounding upside does 6 months of SEO unlock by Month 12?
              </div>
              <a
                href="#projections"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('projections');
                }}
                className="mt-auto text-xs font-semibold text-[#FDA4AF] hover:text-white"
              >
                12-month outlook →
              </a>
            </div>
          </div>

          <div className="deck-meta">
            <div>
              <b className="block font-mono text-[10.5px] font-medium tracking-wider uppercase text-zinc-400">
                Initial Priority
              </b>
              <span className="text-sm font-semibold text-white">SEO Foundation First</span>
            </div>
            <div>
              <b className="block font-mono text-[10.5px] font-medium tracking-wider uppercase text-zinc-400">
                Audit Scope
              </b>
              <span className="text-sm font-semibold text-white">40 Gaps · 34 URLs</span>
            </div>
            <div>
              <b className="block font-mono text-[10.5px] font-medium tracking-wider uppercase text-zinc-400">
                12-Mo Clicks Target
              </b>
              <span className="font-mono text-sm font-semibold text-[#FB7185]">×4.0 Base · ×6.5 Amb</span>
            </div>
            <div>
              <b className="block font-mono text-[10.5px] font-medium tracking-wider uppercase text-zinc-400">
                Brands Covered
              </b>
              <span className="text-sm font-semibold text-white">Metrixra & Market Pulse</span>
            </div>
          </div>

          <div className="no-print flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('brief')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#DC082C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#b80624] cursor-pointer"
            >
              <span>Start with the audit baseline</span>
              <span>→</span>
            </button>
            <button
              type="button"
              onClick={onOpenDownload}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Complete Proposal</span>
            </button>
          </div>
        </div>

        <NextLink
          targetId="brief"
          label="Next · 01 — Audit baseline & top problems"
          onNavigate={onNavigate}
        />
      </section>

      {/* ==================== 01 AUDIT BASELINE ==================== */}
      <section className={pageClass('brief')} id="brief">
        <PageHeader
          eyebrow="01 · Audit Baseline"
          title="Strong primary data held back by fixable technical SEO defects."
          lead={PROPOSAL_META.auditScope}
        />

        <div className="grid gap-4 md:grid-cols-3">
          {PILLAR_RATINGS.map((p) => (
            <div key={p.id} className="rounded-xl border border-zinc-200 bg-white p-5">
              <div className="flex items-baseline justify-between gap-2 border-b border-zinc-100 pb-2.5">
                <span className="text-sm font-bold text-zinc-950">{p.pillar}</span>
                <span
                  className={`font-mono text-xs font-bold ${
                    p.severity === 'fair' ? 'text-amber-700' : 'text-[#DC082C]'
                  }`}
                >
                  {p.rating}
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-600">{p.oneLineReason}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6">
          <h2 className="text-base font-bold text-zinc-950">
            Top 6 Problems in Order of Impact
          </h2>
          <div className="mt-4 space-y-4">
            {EXECUTIVE_TOP_PROBLEMS.map((prob) => (
              <div
                key={prob.rank}
                className="grid grid-cols-[44px_minmax(0,1fr)] items-start gap-3.5"
              >
                <div className="grid h-11 place-items-center rounded-lg border border-zinc-200 bg-zinc-50 font-mono text-xs font-bold text-[#DC082C]">
                  {prob.rank}
                </div>
                <div>
                  <div className="text-sm font-bold text-zinc-950">{prob.title}</div>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                    {prob.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6">
          <h2 className="text-base font-bold text-zinc-950">
            What Is Working Today (7 Existing Assets)
          </h2>
          <ul className="mt-3 grid gap-2.5 text-sm text-zinc-700 sm:grid-cols-2">
            {WORKING_STRENGTHS.map((s, i) => (
              <li key={i} className="flex gap-2.5 rounded-lg bg-zinc-50 p-3 text-xs leading-relaxed">
                <span className="font-mono font-bold text-[#DC082C]">0{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <NextLink
          targetId="brands"
          label="Next · 02 — Two brands & entity collisions"
          onNavigate={onNavigate}
        />
      </section>

      {/* ==================== 02 TWO BRANDS & ENTITY ==================== */}
      <section className={pageClass('brands')} id="brands">
        <PageHeader
          eyebrow="02 · Two-Brand Strategy"
          title="Two brand identities colliding across search & AI knowledge graphs."
          lead="Both Metrix Research & Analytics (corporate consulting) and Market Pulse (syndicated RMS reports) face naming collisions and off-site inconsistencies that dilute authority."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {TWO_BRAND_PROFILES.map((brand, idx) => (
            <div
              key={brand.id}
              className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6"
            >
              <div>
                <div className="border-b border-zinc-200 pb-3.5">
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#DC082C]">
                    Brand 0{idx + 1} · {brand.legalOrProductLabel}
                  </div>
                  <h2 className="mt-1 text-xl font-bold text-zinc-950">{brand.brandName}</h2>
                  <div className="mt-1 font-mono text-xs text-zinc-500">{brand.domainOrPath}</div>
                </div>

                <div className="mt-4 space-y-3 text-sm">
                  <p className="text-zinc-700 leading-relaxed">
                    <strong className="text-zinc-950">Role: </strong>
                    {brand.role}
                  </p>
                  <p className="text-zinc-700 leading-relaxed">
                    <strong className="text-zinc-950">Verified Strength: </strong>
                    {brand.coreStrength}
                  </p>

                  <div className="grid gap-3 pt-1 sm:grid-cols-2">
                    <div className="rounded-lg bg-zinc-50 p-3">
                      <div className="font-mono text-[11px] font-bold uppercase text-zinc-700">
                        Entity Collisions
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-zinc-600">
                        {brand.keyCollisions.map((c) => (
                          <li key={c}>— {c}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-lg bg-zinc-50 p-3">
                      <div className="font-mono text-[11px] font-bold uppercase text-zinc-700">
                        On-Site Gaps
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-zinc-600">
                        {brand.criticalGaps.map((g) => (
                          <li key={g}>— {g}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-zinc-200 pt-4 text-xs leading-relaxed">
                <div className="font-bold text-zinc-950">Growth Opportunity</div>
                <p className="mt-1 text-zinc-600">{brand.growthOpportunity}</p>
                <div className="mt-2.5 rounded-lg bg-[#FFF1F3] p-2.5 text-zinc-900">
                  <strong className="text-[#9F0720]">Priority Action: </strong>
                  {brand.priorityAction}
                </div>
              </div>
            </div>
          ))}
        </div>

        <Takeaway>
          Standardise legal entity naming as <strong>Metrix Research and Analytics Pvt Ltd</strong> and product naming as{' '}
          <strong>MARKET PULSE Retail Measurement Service by Metrix</strong>, bound together with{' '}
          <span className="font-mono">Organization + sameAs</span> schema.
        </Takeaway>

        <NextLink
          targetId="category"
          label="Next · 03 — Competitive landscape & clone domains"
          onNavigate={onNavigate}
        />
      </section>

      {/* ==================== 03 COMPETITIVE LANDSCAPE ==================== */}
      <section className={pageClass('category')} id="category">
        <PageHeader
          eyebrow="03 · Competitive Landscape"
          title="Secondary aggregators own category SERPs while clones hijack brand queries."
          lead="For category searches like “India ceiling fan market”, five report aggregators win retrieval because they publish open summaries, metadata, and structured headings—despite lacking Metrixra’s SKU-level retail panel."
        />

        <div className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6">
          <h2 className="text-base font-bold text-zinc-950">
            Observed Search & Citation Readiness Benchmark (Qualitative Audit Score / 10)
          </h2>
          <p className="mt-1 text-xs text-zinc-500">
            Why aggregators and unblocked clone hosts currently capture Metrixra’s rightful demand.
          </p>
          <div className="mt-4 space-y-2.5">
            <HBar label="MarkNtel Advisors" valueLabel="9 / 10" pct={90} />
            <HBar label="IMARC Group" valueLabel="9 / 10" pct={90} />
            <HBar label="Research and Markets" valueLabel="8 / 10" pct={80} />
            <HBar label="Spherical Insights" valueLabel="7 / 10" pct={70} />
            <HBar label="TechSci Research" valueLabel="7 / 10" pct={70} />
            <HBar label="indiagri.in Clones (Brand)" valueLabel="Outranks" pct={65} muted />
            <HBar label="metrixra.com (Current)" valueLabel="2 / 10" pct={20} muted />
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
          <table className="w-full min-w-[740px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-950 text-white">
                <th className="px-4 py-3 font-semibold">Competitor / Host</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">SERP & AI Impact</th>
                <th className="px-4 py-3 font-semibold">Why They Win Today</th>
                <th className="px-4 py-3 font-semibold">Metrixra Primary Edge</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {COMPETITIVE_LANDSCAPE.map((c) => (
                <tr key={c.name} className="hover:bg-zinc-50">
                  <td className="px-4 py-3 font-bold text-zinc-950">{c.name}</td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-600">{c.type}</td>
                  <td className="px-4 py-3 text-zinc-700">{c.impactArea}</td>
                  <td className="px-4 py-3 text-zinc-600">{c.whyTheyRank}</td>
                  <td className="px-4 py-3 text-zinc-900">{c.metrixraEdge}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <NextLink
          targetId="strategy"
          label="Next · 04 — SEO-first execution strategy"
          onNavigate={onNavigate}
        />
      </section>

      {/* ==================== 04 SEO-FIRST STRATEGY ==================== */}
      <section className={pageClass('strategy')} id="strategy">
        <PageHeader
          eyebrow="04 · Strategy Architecture"
          title="Major initial focus on SEO: fix the chassis before scaling AEO & GEO."
          lead="Answer engines and LLMs cannot reliably cite a site whose clone domains outrank it, whose templates return duplicate titles, and whose report pages hold only 350 words. Months 1–2 concentrate heavily on core SEO."
        />

        <div className="deck-flow">
          <div>
            <span className="font-mono text-[11px] font-bold text-[#DC082C]">STEP 01 · WKS 0–2</span>
            <b className="mt-1 block text-zinc-950">Kill Clones & Redirects</b>
            <p className="mt-1 text-xs text-zinc-600">
              De-index indiagri.in clones, lock www/apex 301s, fix robots.txt & XML sitemap.
            </p>
          </div>
          <div>
            <span className="font-mono text-[11px] font-bold text-[#DC082C]">STEP 02 · WKS 0–2</span>
            <b className="mt-1 block text-zinc-950">Unique Meta & H1s</b>
            <p className="mt-1 text-xs text-zinc-600">
              Unique title/meta for all 34 URLs, add H1s, strip “heading banner” & apostrophe bug.
            </p>
          </div>
          <div>
            <span className="font-mono text-[11px] font-bold text-[#DC082C]">STEP 03 · WKS 2–4</span>
            <b className="mt-1 block text-zinc-950">Schema & Hygiene</b>
            <p className="mt-1 text-xs text-zinc-600">
              Canonicals, OG tags, JSON-LD suite, modal lazy-load, fix broken # links & tel:.
            </p>
          </div>
          <div>
            <span className="font-mono text-[11px] font-bold text-[#DC082C]">STEP 04 · WKS 2–6</span>
            <b className="mt-1 block text-zinc-950">Report & Category SEO</b>
            <p className="mt-1 text-xs text-zinc-600">
              Expand 16 reports to 800–1,500 words; split BLDC, MCB, Emulsions & Waterproofing URLs.
            </p>
          </div>
          <div className="goal">
            <span className="font-mono text-[11px] font-bold text-[#9F0720]">STEP 05 · WKS 6–12</span>
            <b className="mt-1 block text-zinc-950">AEO & GEO Authority</b>
            <p className="mt-1 text-xs text-zinc-700">
              Free India Market Facts hubs, RMS citations, E-E-A-T bios, PR & 30–50 prompt tracking.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6">
          <h2 className="text-base font-bold text-zinc-950">
            Initial Effort Allocation (Months 1–3 Weighted Toward SEO)
          </h2>
          <div className="mt-4 space-y-2.5">
            <HBar label="Technical & On-Page SEO (S1–S10 + Hygiene)" valueLabel="55%" pct={55} />
            <HBar label="Report & Sub-Category SEO Content (S8, S9)" valueLabel="25%" pct={25} />
            <HBar label="AEO Schema, FAQs & Glossary (A1–A7)" valueLabel="12%" pct={12} muted />
            <HBar label="GEO Citations, E-E-A-T & Prompt Panel (G1–G10)" valueLabel="8%" pct={8} muted />
          </div>
        </div>

        <Takeaway>
          <strong>Why SEO first:</strong> Step 1 (removing clone domains) alone restores branded query control; Steps 2–4
          give Google and LLMs distinct, indexable URLs for every category Market Pulse sells.
        </Takeaway>

        <NextLink
          targetId="seo-tech"
          label="Next · 05 — Technical SEO fixes (S1–S10)"
          onNavigate={onNavigate}
        />
      </section>

      {/* ==================== 05 TECHNICAL SEO FIXES ==================== */}
      <section className={pageClass('seo-tech')} id="seo-tech">
        <PageHeader
          eyebrow="05 · Major Focus: Technical SEO"
          title="Critical Technical SEO Remediation (S1–S7 & S10)"
          lead="Stopping duplicate indexing, leaked template strings, host splits, and crawl bloat across all 34 sitemap URLs."
        />

        <div className="deck-board">
          <div className="deck-col">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-700">
              1. Host & Clone Control
            </h3>
            <div className="deck-item">
              <strong className="text-[#DC082C] font-mono text-xs">S1 · Clone Domains</strong>
              <p className="mt-1 text-xs text-zinc-600">
                De-index metrixra.com.indiagri.in & matrix.indiagri.in via 301/auth/noindex + GSC removal.
              </p>
            </div>
            <div className="deck-item">
              <strong className="text-[#DC082C] font-mono text-xs">S4 · www vs Apex</strong>
              <p className="mt-1 text-xs text-zinc-600">
                Standardise sitemap, canonicals & internal links on one host; 301 redirect the other; verify via curl -I.
              </p>
            </div>
            <div className="deck-item">
              <strong className="text-[#DC082C] font-mono text-xs">S5 · XML Sitemap</strong>
              <p className="mt-1 text-xs text-zinc-600">
                Auto-generate real lastmod (fix 2026-08-04 freeze & 33 vs 34 count), add to robots.txt, include 3 newest articles.
              </p>
            </div>
          </div>

          <div className="deck-col">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-700">
              2. Templates & Headings
            </h3>
            <div className="deck-item">
              <strong className="text-[#DC082C] font-mono text-xs">S2 · Duplicate Meta</strong>
              <p className="mt-1 text-xs text-zinc-600">
                Replace identical homepage title/description on /fans-report & articles with unique page metadata.
              </p>
            </div>
            <div className="deck-item">
              <strong className="text-[#DC082C] font-mono text-xs">S3 · Missing H1 & Leaks</strong>
              <p className="mt-1 text-xs text-zinc-600">
                Add one descriptive H1 per page, purge stray “heading banner” snippet text, fix skipped H2→H4/H6 levels.
              </p>
            </div>
          </div>

          <div className="deck-col">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-700">
              3. Tags, Schema & DOM
            </h3>
            <div className="deck-item">
              <strong className="text-[#DC082C] font-mono text-xs">S6 · Canonical & OG</strong>
              <p className="mt-1 text-xs text-zinc-600">
                Deploy self-referencing canonicals plus og:title, og:description, og:image, og:type, twitter:card sitewide.
              </p>
            </div>
            <div className="deck-item">
              <strong className="text-[#DC082C] font-mono text-xs">S7 · Zero JSON-LD</strong>
              <p className="mt-1 text-xs text-zinc-600">
                Implement structured data across corporate, catalog, report, and insight article templates.
              </p>
            </div>
            <div className="deck-item">
              <strong className="text-[#DC082C] font-mono text-xs">S10 · Modal DOM Bloat</strong>
              <p className="mt-1 text-xs text-zinc-600">
                Mount the 3 login/signup/enquiry modals on click instead of rendering them inside initial HTML on every page.
              </p>
            </div>
          </div>
        </div>

        <NextLink
          targetId="seo-content"
          label="Next · 06 — Catalog expansion & 13 hygiene SEO fixes"
          onNavigate={onNavigate}
        />
      </section>

      {/* ==================== 06 CONTENT & HYGIENE SEO ==================== */}
      <section className={pageClass('seo-content')} id="seo-content">
        <PageHeader
          eyebrow="06 · Major Focus: Content & Hygiene SEO"
          title="Expand commercial report pages (S8–S9) & clear all 13 UX/hygiene bugs."
          lead="Turning thin 350-word gated URLs into rankable category assets while cleaning every broken link, encoding bug, and formatting inconsistency."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <div className="font-mono text-xs font-bold text-[#DC082C]">S8 · Shallow Report Catalog</div>
            <h2 className="mt-1 text-base font-bold text-zinc-950">
              Split collapsed URLs & build missing Paints & Putty pages
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              All fan types collapse onto <span className="font-mono">/fans-report</span> and all LEDs onto{' '}
              <span className="font-mono">/led-lighting</span>, while 6 Paints & Putty items link to dead{' '}
              <span className="font-mono">#</span> anchors.
            </p>
            <div className="mt-3 rounded-lg bg-zinc-50 p-3 text-xs text-zinc-800">
              <strong>Zapack Build Plan:</strong> Create dedicated sub-category landing pages for Ceiling Fans, BLDC
              Fans, MCB, Wiring Devices, Mixer Grinders, Emulsions, and Waterproofing—and build or remove dead{' '}
              <span className="font-mono">#</span> links.
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <div className="font-mono text-xs font-bold text-[#DC082C]">S9 · Thin Money Pages</div>
            <h2 className="mt-1 text-base font-bold text-zinc-950">
              Expand all 16 reports from ~400 words to 800–1,500 words
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Currently reports carry 350–450 words and <span className="font-mono">/about-us</span> ~200 words with
              no preview data or methodology.
            </p>
            <div className="mt-3 rounded-lg bg-zinc-50 p-3 text-xs text-zinc-800">
              <strong>Zapack Template Spec:</strong> Standardise every report page with Scope, Methodology, Retail
              Panel Size, Sample Charts, a Free Key-Findings Excerpt, and 4–8 Category FAQs.
            </div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
          <table className="w-full min-w-[700px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-950 text-white">
                <th className="w-16 px-4 py-3 font-semibold">ID</th>
                <th className="w-56 px-4 py-3 font-semibold">Medium / Low SEO & UX Issue</th>
                <th className="px-4 py-3 font-semibold">Evidence Found</th>
                <th className="px-4 py-3 font-semibold">Fix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {SEO_HYGIENE_GAPS.map((g) => (
                <tr key={g.id} className="hover:bg-zinc-50">
                  <td className="px-4 py-2.5 font-mono text-xs font-bold text-zinc-600">{g.id}</td>
                  <td className="px-4 py-2.5 font-semibold text-zinc-950">{g.title}</td>
                  <td className="px-4 py-2.5 text-zinc-600">{g.evidence}</td>
                  <td className="px-4 py-2.5 text-zinc-800">{g.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <NextLink
          targetId="aeo"
          label="Next · 07 — AEO playbook & schema plan (A1–A7)"
          onNavigate={onNavigate}
        />
      </section>

      {/* ==================== 07 AEO PLAYBOOK ==================== */}
      <section className={pageClass('aeo')} id="aeo">
        <PageHeader
          eyebrow="07 · Answer Engine Optimisation (AEO)"
          title="Structure direct answers, tables, and JSON-LD across every template."
          lead="Once technical SEO is clean, AEO formats Metrixra’s data so search engines, featured snippets, and voice assistants extract accurate answers immediately."
        />

        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-950 text-white">
                <th className="w-16 px-4 py-3 font-semibold">ID</th>
                <th className="w-52 px-4 py-3 font-semibold">AEO Gap</th>
                <th className="px-4 py-3 font-semibold">Audit Evidence</th>
                <th className="px-4 py-3 font-semibold">Execution Fix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {AEO_GAPS.map((g) => (
                <tr key={g.id} className="hover:bg-zinc-50">
                  <td className="px-4 py-3 font-mono text-xs font-bold text-[#DC082C]">{g.id}</td>
                  <td className="px-4 py-3 font-bold text-zinc-950">{g.title}</td>
                  <td className="px-4 py-3 text-zinc-600">{g.evidence}</td>
                  <td className="px-4 py-3 text-zinc-800">{g.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6">
          <h2 className="text-base font-bold text-zinc-950">
            Complete JSON-LD Schema Blueprint (A6)
          </h2>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3 text-xs">
            {[
              ['Organization + sameAs', 'Sitewide legal identity & social graph'],
              ['WebSite', 'Primary search domain & sitelinks box'],
              ['BreadcrumbList', 'Report, sub-category & insight hierarchy'],
              ['Article', 'Author, datePublished, dateModified, publisher'],
              ['FAQPage', 'Visible Q&A blocks on 16 reports + Consult/About'],
              ['CollectionPage / ItemList', 'Market Pulse catalog index'],
              ['Product / Offer', 'Individual report pages with ₹2,00,000 formatting'],
              ['LocalBusiness', 'Both offices (incl. claimed Noida GBP)'],
              ['VideoObject', 'Embedded video titles & metadata'],
            ].map(([name, desc]) => (
              <div key={name} className="rounded-lg border border-zinc-200 bg-zinc-50 p-3">
                <div className="font-mono font-bold text-zinc-950">{name}</div>
                <div className="mt-1 text-zinc-600">{desc}</div>
              </div>
            ))}
          </div>
        </div>

        <NextLink
          targetId="geo"
          label="Next · 08 — GEO & AI citation engine (G1–G10)"
          onNavigate={onNavigate}
        />
      </section>

      {/* ==================== 08 GEO & AI CITATIONS ==================== */}
      <section className={pageClass('geo')} id="geo">
        <PageHeader
          eyebrow="08 · Generative Engine Optimisation (GEO)"
          title="Turn uncited retail figures into primary sources that LLMs cite."
          lead="AI engines discount uncited statistics and merge ambiguous brand names. Publishing attributed RMS facts and on-site E-E-A-T closes the gap against MarkNtel and IMARC."
        />

        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-950 text-white">
                <th className="w-16 px-4 py-3 font-semibold">ID</th>
                <th className="w-48 px-4 py-3 font-semibold">GEO Gap</th>
                <th className="px-4 py-3 font-semibold">Evidence & Why LLMs Skip It</th>
                <th className="px-4 py-3 font-semibold">Zapack Fix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {GEO_GAPS.map((g) => (
                <tr key={g.id} className="align-top hover:bg-zinc-50">
                  <td className="px-4 py-3 font-mono text-xs font-bold text-[#DC082C]">{g.id}</td>
                  <td className="px-4 py-3 font-bold text-zinc-950">{g.title}</td>
                  <td className="px-4 py-3 text-zinc-600">
                    <div>{g.evidence}</div>
                    {g.whyItMatters && (
                      <div className="mt-1 text-xs text-zinc-500">
                        <strong className="text-zinc-700">Impact:</strong> {g.whyItMatters}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-zinc-800">{g.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Takeaway>
          Every public statistic (such as <strong>₹20,000 Cr+</strong>, <strong>8–10% CAGR</strong>,{' '}
          <strong>80 Mn+ units</strong>, <strong>25–30% BLDC share</strong>) will carry an inline citation:{' '}
          <span className="font-mono text-xs">
            “Source: Metrix Market Pulse RMS, FY25, N outlets, X towns”
          </span>{' '}
          plus a linked methodology page and weekly 30–50 prompt AI tracking.
        </Takeaway>

        <NextLink
          targetId="projections"
          label="Next · 09 — 12-month growth outlook & simulator"
          onNavigate={onNavigate}
        />
      </section>

      {/* ==================== 09 12-MONTH OUTLOOK ==================== */}
      <section className={pageClass('projections')} id="projections">
        <PageHeader
          eyebrow="09 · 6 Months of SEO → 12-Month Outlook"
          title="Compounding non-brand organic traffic across Months 7–12."
          lead="Months 1–6 execute the SEO-first roadmap; Months 7–12 harvest compounding authority. Stopping after Month 6 forfeits most second-half growth."
        />

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <div className="font-mono text-xs font-bold text-amber-700">Conservative</div>
            <div className="mt-1 font-mono text-3xl font-extrabold text-zinc-950 tabular-nums">×2.2</div>
            <div className="text-xs text-zinc-500">Non-brand clicks at Month 12</div>
          </div>
          <div className="rounded-xl border border-zinc-950 bg-zinc-950 p-5 text-white">
            <div className="font-mono text-xs font-bold text-[#FB7185]">Base Case (Target)</div>
            <div className="mt-1 font-mono text-3xl font-extrabold text-white tabular-nums">×4.0</div>
            <div className="text-xs text-zinc-400">Non-brand clicks at Month 12</div>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <div className="font-mono text-xs font-bold text-emerald-700">Ambitious</div>
            <div className="mt-1 font-mono text-3xl font-extrabold text-zinc-950 tabular-nums">×6.5</div>
            <div className="text-xs text-zinc-500">Non-brand clicks at Month 12</div>
          </div>
        </div>

        <ProjectionChart />

        {/* Interactive Worked Example */}
        <div className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-3 border-b border-zinc-200 pb-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-bold text-zinc-950">
                Worked Example Simulator (Replace 500 with Search Console Baseline)
              </h2>
              <p className="text-xs text-zinc-500">
                Adjust baseline monthly non-brand clicks to project Month 6 and Month 12 volume.
              </p>
            </div>
            <div className="no-print flex items-center gap-2">
              <label htmlFor="deck-baseline" className="text-xs font-semibold text-zinc-700">
                Current Clicks/Mo
              </label>
              <input
                id="deck-baseline"
                type="number"
                min={50}
                max={50000}
                step={50}
                value={baselineClicks}
                onChange={(e) => setBaselineClicks(Number(e.target.value))}
                className="w-24 rounded-lg border border-zinc-300 px-2.5 py-1.5 font-mono text-sm font-bold text-zinc-950 tabular-nums focus:border-[#DC082C] focus:outline-none"
              />
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3 text-xs">
            <div className="rounded-lg bg-zinc-50 p-3.5">
              <div className="font-bold text-amber-700">Conservative</div>
              <div className="mt-1.5 flex justify-between">
                <span>Month 6 (×1.4)</span>
                <strong className="font-mono tabular-nums">{Math.round(safeBaseline * 1.4).toLocaleString('en-IN')}</strong>
              </div>
              <div className="mt-1 flex justify-between">
                <span>Month 12 (×2.2)</span>
                <strong className="font-mono tabular-nums">{Math.round(safeBaseline * 2.2).toLocaleString('en-IN')}</strong>
              </div>
            </div>
            <div className="rounded-lg bg-[#FFF1F3] p-3.5">
              <div className="font-bold text-[#DC082C]">Base Case</div>
              <div className="mt-1.5 flex justify-between">
                <span>Month 6 (×2.0)</span>
                <strong className="font-mono tabular-nums">{Math.round(safeBaseline * 2.0).toLocaleString('en-IN')}</strong>
              </div>
              <div className="mt-1 flex justify-between">
                <span>Month 12 (×4.0)</span>
                <strong className="font-mono text-[#DC082C] tabular-nums">{Math.round(safeBaseline * 4.0).toLocaleString('en-IN')}</strong>
              </div>
            </div>
            <div className="rounded-lg bg-zinc-50 p-3.5">
              <div className="font-bold text-emerald-700">Ambitious</div>
              <div className="mt-1.5 flex justify-between">
                <span>Month 6 (×2.8)</span>
                <strong className="font-mono tabular-nums">{Math.round(safeBaseline * 2.8).toLocaleString('en-IN')}</strong>
              </div>
              <div className="mt-1 flex justify-between">
                <span>Month 12 (×6.5)</span>
                <strong className="font-mono text-emerald-700 tabular-nums">{Math.round(safeBaseline * 6.5).toLocaleString('en-IN')}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Tables */}
        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
          <table className="w-full min-w-[660px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-950 text-white">
                <th className="px-4 py-3 font-semibold">Scenario</th>
                <th className="px-4 py-3 font-semibold">M3</th>
                <th className="px-4 py-3 font-semibold">M6</th>
                <th className="px-4 py-3 font-semibold">M9</th>
                <th className="px-4 py-3 font-semibold">M12</th>
                <th className="px-4 py-3 font-semibold">What Drives It</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {HEADLINE_SCENARIOS.map((s) => (
                <tr key={s.scenario} className="hover:bg-zinc-50">
                  <td className="px-4 py-2.5 font-bold text-zinc-950">{s.scenario}</td>
                  <td className="px-4 py-2.5 font-mono tabular-nums">{s.m3}</td>
                  <td className="px-4 py-2.5 font-mono tabular-nums">{s.m6}</td>
                  <td className="px-4 py-2.5 font-mono tabular-nums">{s.m9}</td>
                  <td className="px-4 py-2.5 font-mono font-bold text-[#DC082C] tabular-nums">{s.m12}</td>
                  <td className="px-4 py-2.5 text-zinc-600">{s.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-950 text-white">
                <th className="px-4 py-3 font-semibold">Base Case KPI Outlook</th>
                <th className="px-4 py-3 font-semibold">M3</th>
                <th className="px-4 py-3 font-semibold">M6</th>
                <th className="px-4 py-3 font-semibold">M9</th>
                <th className="px-4 py-3 font-semibold">M12</th>
                <th className="px-4 py-3 font-semibold">Confidence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {PROJECTION_KPIS_BASE.map((r) => (
                <tr key={r.kpi} className="hover:bg-zinc-50">
                  <td className="px-4 py-2.5 font-semibold text-zinc-950">{r.kpi}</td>
                  <td className="px-4 py-2.5 font-mono tabular-nums">{r.month3}</td>
                  <td className="px-4 py-2.5 font-mono tabular-nums">{r.month6}</td>
                  <td className="px-4 py-2.5 font-mono tabular-nums">{r.month9}</td>
                  <td className="px-4 py-2.5 font-mono font-bold text-zinc-950 tabular-nums">{r.month12}</td>
                  <td className="px-4 py-2.5 text-xs text-zinc-600">{r.confidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-950 text-white">
                <th className="px-4 py-3 font-semibold">What Separates Scenarios</th>
                <th className="px-4 py-3 font-semibold">Conservative</th>
                <th className="px-4 py-3 font-semibold">Base Case</th>
                <th className="px-4 py-3 font-semibold">Ambitious</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {SCENARIO_SEPARATORS.map((r) => (
                <tr key={r.lever} className="hover:bg-zinc-50">
                  <td className="px-4 py-2.5 font-bold text-zinc-950">{r.lever}</td>
                  <td className="px-4 py-2.5 text-zinc-600">{r.conservative}</td>
                  <td className="px-4 py-2.5 font-medium text-zinc-900">{r.base}</td>
                  <td className="px-4 py-2.5 text-zinc-700">{r.ambitious}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <NextLink
          targetId="roadmap"
          label="Next · 10 — 90-day roadmap & decision gates"
          onNavigate={onNavigate}
        />
      </section>

      {/* ==================== 10 90-DAY ROADMAP (REFERENCE FORMAT) ==================== */}
      <section className={pageClass('roadmap')} id="roadmap">
        <PageHeader
          eyebrow="10 · 90-Day Roadmap & 12-Month Phases"
          title="Three phases, each ending with a gate—starting with SEO foundations."
          lead="Sequenced by dependency: kill duplicate clone domains and repair templates first, expand commercial report pages second, then scale category citations."
        />

        {/* Reference-style 3-column .weeks board with Gate cards */}
        <div className="deck-board">
          <div className="deck-col">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-700">
              Weeks 0–2 · Stop the Damage (SEO)
            </h3>
            {ACTION_PLAN.filter((a) => a.horizon === 'Weeks 0–2: Stop the Damage').map((step) => (
              <div key={step.step} className="deck-item">
                <b className="block text-zinc-950">
                  <span className="font-mono text-[#DC082C] mr-1">0{step.step}.</span>
                  {step.title}
                </b>
                <span className="mt-1 block text-xs text-zinc-600">{step.detail}</span>
              </div>
            ))}
            <div className="deck-gate">
              <b className="block font-mono text-[11px] uppercase tracking-wider text-[#FB7185]">
                Gate 1
              </b>
              Clones de-indexed; canonical host, sitemap, H1s & unique titles live across 34 URLs.
            </div>
          </div>

          <div className="deck-col">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-700">
              Weeks 2–6 · Build SEO & E-E-A-T
            </h3>
            {ACTION_PLAN.filter((a) => a.horizon === 'Weeks 2–6: Build the Foundation').map((step) => (
              <div key={step.step} className="deck-item">
                <b className="block text-zinc-950">
                  <span className="font-mono text-[#DC082C] mr-1">
                    {String(step.step).padStart(2, '0')}.
                  </span>
                  {step.title}
                </b>
                <span className="mt-1 block text-xs text-zinc-600">{step.detail}</span>
              </div>
            ))}
            <div className="deck-gate">
              <b className="block font-mono text-[11px] uppercase tracking-wider text-[#FB7185]">
                Gate 2
              </b>
              16 report pages expanded, sub-categories live, Rich Results Test passing 100%.
            </div>
          </div>

          <div className="deck-col">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-700">
              Weeks 6–12 · Win AEO & GEO Citations
            </h3>
            {ACTION_PLAN.filter((a) => a.horizon === 'Weeks 6–12: Win Citations').map((step) => (
              <div key={step.step} className="deck-item">
                <b className="block text-zinc-950">
                  <span className="font-mono text-[#DC082C] mr-1">{step.step}.</span>
                  {step.title}
                </b>
                <span className="mt-1 block text-xs text-zinc-600">{step.detail}</span>
              </div>
            ))}
            <div className="deck-gate">
              <b className="block font-mono text-[11px] uppercase tracking-wider text-[#FB7185]">
                Gate 3
              </b>
              Day 90 GSC recalibration & first 30–50 AI prompt citation baseline measured.
            </div>
          </div>
        </div>

        {/* 5-Phase 12-Month Progression */}
        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-950 text-white">
                <th className="w-36 px-4 py-3 font-semibold">12-Month Phase</th>
                <th className="px-4 py-3 font-semibold">Work Delivered</th>
                <th className="px-4 py-3 font-semibold">What You Should See</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {PHASE_TIMELINE.map((p) => (
                <tr key={p.phase} className="hover:bg-zinc-50">
                  <td className="px-4 py-3">
                    <span className="font-mono text-xs font-bold text-[#DC082C]">{p.phase}</span>
                    <div className="font-bold text-zinc-950">{p.title}</div>
                  </td>
                  <td className="px-4 py-3 text-zinc-700">{p.work}</td>
                  <td className="px-4 py-3 text-zinc-600">{p.whatYouShouldSee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 90-Day KPI Table */}
        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
          <table className="w-full min-w-[620px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-950 text-white">
                <th className="px-4 py-3 font-semibold">90-Day Measurement KPI</th>
                <th className="px-4 py-3 font-semibold">Baseline</th>
                <th className="px-4 py-3 font-semibold">Target (90 Days)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {NINETY_DAY_KPIS.map((k) => (
                <tr key={k.kpi} className="hover:bg-zinc-50">
                  <td className="px-4 py-2.5 font-semibold text-zinc-950">{k.kpi}</td>
                  <td className="px-4 py-2.5 text-zinc-600">{k.baseline}</td>
                  <td className="px-4 py-2.5 font-mono font-bold text-[#DC082C]">{k.target90Days}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <NextLink
          targetId="unknowns"
          label="Next · 11 — Gray areas, verification & forecast risks"
          onNavigate={onNavigate}
        />
      </section>

      {/* ==================== 11 GRAY AREAS & RISKS ==================== */}
      <section className={pageClass('unknowns')} id="unknowns">
        <PageHeader
          eyebrow="11 · Gray Areas & Verification"
          title="What must be verified before touching live templates."
          lead="Because the audit used rendered pages, sitemap.xml, robots.txt, and live search results, six technical checks and seven forecast caveats govern Week 1."
        />

        <div className="grid gap-3.5 md:grid-cols-2">
          {VERIFY_BEFORE_ACTING.map((item, idx) => (
            <div key={idx} className="deck-gray">
              <b className="block font-mono text-[11px] font-bold uppercase tracking-wider text-amber-800 mb-1">
                Verify 0{idx + 1}
              </b>
              <span className="text-zinc-800">{item}</span>
            </div>
          ))}
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <h2 className="text-base font-bold text-zinc-950">7 Forecast Risks & Caveats</h2>
            <div className="mt-3 divide-y divide-zinc-100">
              {RISKS_AND_CAVEATS.map((r) => (
                <div key={r.title} className="py-2.5 first:pt-0 last:pb-0 text-xs leading-relaxed">
                  <strong className="text-zinc-950">{r.title}: </strong>
                  <span className="text-zinc-600">{r.detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <h2 className="text-base font-bold text-zinc-950">5 Recommended Immediate Next Steps</h2>
            <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-zinc-700">
              {RECOMMENDED_NEXT_STEPS.map((s, i) => (
                <li key={i} className="flex gap-2.5 rounded-lg bg-zinc-50 p-3">
                  <span className="font-mono font-bold text-[#DC082C]">0{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <NextLink
          targetId="engagement"
          label="Next · 12 — Engagement scope, ₹45,000/mo pricing & download"
          onNavigate={onNavigate}
        />
      </section>

      {/* ==================== 12 ENGAGEMENT & PRICING ==================== */}
      <section className={pageClass('engagement')} id="engagement">
        <PageHeader
          eyebrow="12 · Engagement & Pricing"
          title="Zapack SEO-First Retainer & Complete Proposal Export."
          lead="Full-stack technical SEO, content expansion, AEO schema, and GEO citation execution delivered under one transparent monthly engagement."
        />

        <div className="rounded-2xl bg-zinc-950 p-6 text-white sm:p-8 border-t-4 border-[#DC082C]">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/aistudio/logo-zapack-linkedin-new_6e149cc7.png"
                  alt="Zapack Brand Seal"
                  referrerPolicy="no-referrer"
                  className="h-11 w-11 rounded-full bg-white p-0.5 object-contain"
                />
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-[#FB7185]">
                    Proposal From Zapack
                  </div>
                  <div className="text-lg font-bold text-white">
                    SEO, AEO & GEO Execution Retainer
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-baseline gap-2.5">
                <span className="font-mono text-4xl font-extrabold tracking-tight text-white tabular-nums">
                  {PROPOSAL_META.monthlyRetainerFormatted}
                </span>
                <span className="text-sm text-zinc-400">{PROPOSAL_META.currencyNote}</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Recommended 6-Month Core Execution Programme:{' '}
                <strong className="text-white">{PROPOSAL_META.sixMonthTotalFormatted}</strong> (6 ×{' '}
                {PROPOSAL_META.monthlyRetainerFormatted}/month), prioritising technical SEO and commercial
                catalog growth in Months 1–3 before scaling AEO & GEO citations, followed by optional Months 7–12
                compounding maintenance.
              </p>

              <div className="mt-4 rounded-lg border border-amber-500/40 bg-amber-950/35 px-4 py-3 text-xs leading-relaxed text-amber-100">
                <span className="font-mono font-bold uppercase tracking-wider text-amber-300">
                  Note · Exclusions:{' '}
                </span>
                Website development charges are not included in this monthly retainer. Zapack provides full SEO,
                AEO &amp; GEO audits, technical specifications, schema/metadata blueprints, and content; code
                changes or template engineering on metrixra.com are either executed by your development team or
                quoted separately.
              </div>
            </div>

            <div className="no-print space-y-2.5 rounded-xl border border-zinc-800 bg-zinc-900 p-5 lg:col-span-5">
              <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                Download Complete Proposal
              </div>
              <button
                type="button"
                onClick={onDownloadHtml}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#DC082C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#b80624] cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Standalone Proposal (.html)</span>
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={onPrintPdf}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs font-semibold text-white hover:bg-zinc-800 cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onDownloadMarkdown}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs font-semibold text-white hover:bg-zinc-800 cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Brief (.md)</span>
                </button>
              </div>
              {downloadSuccess && (
                <div className="flex items-center gap-2 rounded-lg border border-emerald-800 bg-emerald-950/70 px-3 py-2 text-xs text-emerald-300">
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{downloadSuccess}</span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {ZAPACK_RETAINER_BREAKDOWN.map((b) => (
              <div key={b.pillar} className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-800 pb-2">
                  <span className="text-sm font-bold text-white">{b.pillar}</span>
                  <span className="font-mono text-[11px] text-[#FB7185]">{b.allocation}</span>
                </div>
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-zinc-300">
                  {b.deliverables.map((d) => (
                    <li key={d}>— {d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <NextLink
          targetId="evidence"
          label="Next · R1 — Complete 40-gap evidence ledger & sources"
          onNavigate={onNavigate}
        />
      </section>

      {/* ==================== R1 EVIDENCE LEDGER ==================== */}
      <section className={pageClass('evidence')} id="evidence">
        <PageHeader
          eyebrow="R1 · Research & Evidence Ledger"
          title="Master Audit Ledger (All 40 Findings & Sources)"
          lead="Every technical SEO, hygiene, AEO, and GEO finding documented during the audit of metrixra.com."
        />

        <div className="no-print flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5 rounded-lg border border-zinc-200 bg-white p-1">
            {(
              [
                ['ALL', `All (${ALL_GAPS.length})`],
                ['SEO-Critical', `SEO Critical (${SEO_CRITICAL_GAPS.length})`],
                ['SEO-Hygiene', `Hygiene (${SEO_HYGIENE_GAPS.length})`],
                ['AEO', `AEO (${AEO_GAPS.length})`],
                ['GEO', `GEO (${GEO_GAPS.length})`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setLedgerFilter(id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  ledgerFilter === id
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={ledgerQuery}
              onChange={(e) => setLedgerQuery(e.target.value)}
              placeholder="Search evidence ledger..."
              aria-label="Search evidence ledger"
              className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-9 pr-3 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-[#DC082C] focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-950 text-white">
                <th className="w-16 px-4 py-3 font-semibold">ID</th>
                <th className="w-28 px-4 py-3 font-semibold">Pillar</th>
                <th className="w-48 px-4 py-3 font-semibold">Gap</th>
                <th className="px-4 py-3 font-semibold">Evidence</th>
                <th className="px-4 py-3 font-semibold">Execution Fix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {filteredLedger.map((g) => (
                <tr key={g.id} className="align-top hover:bg-zinc-50">
                  <td className="px-4 py-3 font-mono text-xs font-bold text-[#DC082C]">{g.id}</td>
                  <td className="px-4 py-3 text-xs">
                    <div className="font-semibold text-zinc-900">{g.category}</div>
                    <div className="font-mono text-[11px] text-zinc-500">{g.priority}</div>
                  </td>
                  <td className="px-4 py-3 font-semibold text-zinc-950">{g.title}</td>
                  <td className="px-4 py-3 text-zinc-600">{g.evidence}</td>
                  <td className="px-4 py-3 text-zinc-800">{g.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5">
          <h2 className="text-sm font-bold text-zinc-950">Sources & Sampled URLs</h2>
          <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-600">
            {AUDIT_SOURCES.map((src) => (
              <li key={src}>— {src}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
