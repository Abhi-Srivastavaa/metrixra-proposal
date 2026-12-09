import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  AEO_GAPS,
  ALL_GAPS,
  GEO_GAPS,
  SEO_CRITICAL_GAPS,
  SEO_HYGIENE_GAPS,
  type AuditGap,
} from '../data/proposalData';

type FilterTab = 'SEO-Critical' | 'SEO-Hygiene' | 'AEO' | 'GEO' | 'ALL';

const TABS: { id: FilterTab; label: string; count: number }[] = [
  { id: 'SEO-Critical', label: 'Critical SEO (S1–S10)', count: SEO_CRITICAL_GAPS.length },
  { id: 'SEO-Hygiene', label: 'Hygiene & UX', count: SEO_HYGIENE_GAPS.length },
  { id: 'AEO', label: 'AEO Gaps (A1–A7)', count: AEO_GAPS.length },
  { id: 'GEO', label: 'GEO & AI (G1–G10)', count: GEO_GAPS.length },
  { id: 'ALL', label: 'All Findings', count: ALL_GAPS.length },
];

export function GapAuditSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>('SEO-Critical');
  const [query, setQuery] = useState('');

  const filteredGaps = useMemo(() => {
    const base =
      activeTab === 'ALL' ? ALL_GAPS : ALL_GAPS.filter((item) => item.category === activeTab);
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return base;
    return base.filter(
      (item) =>
        item.id.toLowerCase().includes(trimmed) ||
        item.title.toLowerCase().includes(trimmed) ||
        item.evidence.toLowerCase().includes(trimmed) ||
        item.fix.toLowerCase().includes(trimmed) ||
        (item.whyItMatters && item.whyItMatters.toLowerCase().includes(trimmed))
    );
  }, [activeTab, query]);

  const renderGapTable = (gaps: AuditGap[]) => (
    <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
      <table className="w-full min-w-[820px] border-collapse text-left text-sm">
        <thead>
          <tr className="bg-zinc-950 text-white">
            <th className="w-16 px-4 py-3.5 text-xs font-semibold">ID</th>
            <th className="w-32 px-4 py-3.5 text-xs font-semibold">Pillar · Priority</th>
            <th className="w-52 px-4 py-3.5 text-xs font-semibold">Gap</th>
            <th className="px-4 py-3.5 text-xs font-semibold">Audit Evidence & Impact</th>
            <th className="px-4 py-3.5 text-xs font-semibold">Zapack Execution Fix</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200">
          {gaps.map((gap) => (
            <tr key={gap.id} className="align-top hover:bg-zinc-50/70">
              <td className="px-4 py-3.5 font-mono text-xs font-bold text-[#DC082C] tabular-nums">
                {gap.id}
              </td>
              <td className="px-4 py-3.5 text-xs">
                <div className="font-semibold text-zinc-900">
                  {gap.category === 'SEO-Critical'
                    ? 'SEO'
                    : gap.category === 'SEO-Hygiene'
                      ? 'SEO Hygiene'
                      : gap.category}
                </div>
                <div
                  className={`mt-0.5 font-mono text-[11px] ${
                    gap.priority === 'Critical'
                      ? 'text-[#DC082C] font-semibold'
                      : gap.priority === 'High'
                        ? 'text-amber-700 font-semibold'
                        : 'text-zinc-500'
                  }`}
                >
                  {gap.priority}
                </div>
              </td>
              <td className="px-4 py-3.5 font-semibold text-zinc-950">{gap.title}</td>
              <td className="px-4 py-3.5 text-zinc-700 leading-relaxed">
                <p>{gap.evidence}</p>
                {gap.whyItMatters && (
                  <p className="mt-1.5 text-xs text-zinc-500">
                    <span className="font-semibold text-zinc-700">Why it matters: </span>
                    {gap.whyItMatters}
                  </p>
                )}
              </td>
              <td className="px-4 py-3.5 text-zinc-800 leading-relaxed">{gap.fix}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <section id="audit" className="border-t border-zinc-200 bg-zinc-50/50 py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="text-xs font-medium text-zinc-500">
              02. Complete Technical, Content & AI Visibility Audit
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl text-balance">
              Every Gap Across SEO, AEO & GEO (40 Findings)
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-600">
              Inspect every critical technical blocker, hygiene defect, answer-engine omission, and generative-AI citation gap
              identified across sampled templates, <span className="font-mono text-zinc-800">sitemap.xml</span>, and live searches.
            </p>
          </div>

          <div className="no-print relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter gaps (e.g. BLDC, schema, clone)..."
              aria-label="Filter audit gaps"
              className="w-full rounded-lg border border-zinc-200 bg-white py-2.5 pl-9 pr-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#DC082C] focus:outline-none"
            />
          </div>
        </div>

        {/* Segmented Control Tabs */}
        <div className="no-print mt-8 flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-200 bg-white p-1.5">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    active ? 'text-zinc-300' : 'text-zinc-400'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive screen view */}
        <div className="no-print mt-6">
          {filteredGaps.length === 0 ? (
            <div className="rounded-xl border border-zinc-200 bg-white p-10 text-center">
              <p className="text-sm font-medium text-zinc-900">No audit findings match "{query}".</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveTab('ALL');
                }}
                className="mt-3 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 cursor-pointer"
              >
                Show all 40 findings
              </button>
            </div>
          ) : (
            renderGapTable(filteredGaps)
          )}
        </div>

        {/* Print-only complete 40-gap table so PDF export never omits hidden tabs */}
        <div className="print-only hidden mt-6">{renderGapTable(ALL_GAPS)}</div>
      </div>
    </section>
  );
}
