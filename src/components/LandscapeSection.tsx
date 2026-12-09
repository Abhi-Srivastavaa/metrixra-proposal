import {
  COMPETITIVE_LANDSCAPE,
  EXECUTIVE_TOP_PROBLEMS,
  PILLAR_RATINGS,
  TWO_BRAND_PROFILES,
  WORKING_STRENGTHS,
} from '../data/proposalData';

export function LandscapeSection() {
  return (
    <section id="landscape" className="border-t border-zinc-200 py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-medium text-zinc-500">
            01. Executive Findings · Dual-Brand Strategy & Competitive Landscape
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl text-balance">
            Two Brand Identities, One Primary Data Moat
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-600">
            The audit reveals two distinct brand assets under <span className="font-semibold text-zinc-900">metrixra.com</span>—your
            corporate consulting identity and your syndicated Market Pulse data product. Resolving brand collisions and reclaiming visibility
            from aggregators and clone domains is the fastest path to compounding organic demand.
          </p>
        </div>

        {/* Indicative Pillar Ratings */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PILLAR_RATINGS.map((pillar) => (
            <div
              key={pillar.id}
              className="print-avoid-break rounded-xl border border-zinc-200 bg-white p-6"
            >
              <div className="flex items-baseline justify-between gap-3 border-b border-zinc-100 pb-3">
                <div>
                  <div className="text-sm font-semibold text-zinc-950">{pillar.pillar}</div>
                  <div className="mt-0.5 text-xs text-zinc-500">{pillar.subtitle}</div>
                </div>
                <span
                  className={`font-mono text-sm font-bold whitespace-nowrap shrink-0 ${
                    pillar.severity === 'fair' ? 'text-amber-700' : 'text-[#DC082C]'
                  }`}
                >
                  {pillar.rating}
                </span>
              </div>
              <p className="mt-3.5 text-sm leading-relaxed text-zinc-600">{pillar.oneLineReason}</p>
            </div>
          ))}
        </div>

        {/* Brand-by-Brand Deep Dive (Two Brands) */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-zinc-950">
                Brand-by-Brand Strategy & Growth Opportunities
              </h3>
              <p className="mt-1 text-sm text-zinc-600">
                Dedicated positioning and remediation plan for both brand pillars surfaced in the audit.
              </p>
            </div>
          </div>

          <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-2">
            {TWO_BRAND_PROFILES.map((brand, idx) => (
              <div
                key={brand.id}
                className="print-avoid-break flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50/60 p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-4">
                    <div>
                      <div className="text-xs font-semibold text-[#DC082C]">
                        Brand {idx === 0 ? '01' : '02'} · {brand.legalOrProductLabel}
                      </div>
                      <h4 className="mt-1 text-xl font-bold text-zinc-950">{brand.brandName}</h4>
                    </div>
                    <span className="font-mono text-xs text-zinc-500">{brand.domainOrPath}</span>
                  </div>

                  <div className="mt-5 space-y-4 text-sm">
                    <div>
                      <div className="text-xs font-semibold text-zinc-900">Role & Current State</div>
                      <p className="mt-1 leading-relaxed text-zinc-600">
                        {brand.role} <span className="text-zinc-900 font-medium">{brand.currentVisibility}</span>
                      </p>
                    </div>

                    <div>
                      <div className="text-xs font-semibold text-zinc-900">Verified Core Strength</div>
                      <p className="mt-1 leading-relaxed text-zinc-600">{brand.coreStrength}</p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <div className="text-xs font-semibold text-zinc-900">Entity & SERP Collisions</div>
                        <ul className="mt-1.5 space-y-1.5 text-xs leading-relaxed text-zinc-600">
                          {brand.keyCollisions.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="font-mono text-[#DC082C]" aria-hidden="true">—</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-zinc-900">Critical Content & Trust Gaps</div>
                        <ul className="mt-1.5 space-y-1.5 text-xs leading-relaxed text-zinc-600">
                          {brand.criticalGaps.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="font-mono text-zinc-400" aria-hidden="true">—</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-zinc-200 pt-4">
                  <div className="text-xs font-semibold text-zinc-950">Growth Opportunity</div>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-700">{brand.growthOpportunity}</p>
                  <div className="mt-3 rounded-lg bg-white p-3 text-xs leading-relaxed text-zinc-800 border border-zinc-200">
                    <span className="font-semibold text-[#DC082C]">Priority Action: </span>
                    {brand.priorityAction}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Competitive Landscape Visual Comparison */}
        <div className="mt-14">
          <h3 className="text-xl font-bold tracking-tight text-zinc-950">
            Competitive Landscape: Primary Retail Data vs. Aggregators & Clones
          </h3>
          <p className="mt-1 max-w-3xl text-sm text-zinc-600">
            For high-intent searches such as <span className="font-mono text-zinc-900">“India ceiling fan market”</span>, five secondary
            report aggregators dominate Google and AI answers while duplicate domains cannibalise branded searches.
          </p>

          <div className="mt-6 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-zinc-950 text-white">
                  <th className="px-4 py-3.5 text-xs font-semibold">Competitor / Entity</th>
                  <th className="px-4 py-3.5 text-xs font-semibold">Category</th>
                  <th className="px-4 py-3.5 text-xs font-semibold">Where They Capture Demand</th>
                  <th className="px-4 py-3.5 text-xs font-semibold">Why They Outrank Today</th>
                  <th className="px-4 py-3.5 text-xs font-semibold">Metrixra Winning Edge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {COMPETITIVE_LANDSCAPE.map((row) => (
                  <tr key={row.name} className="hover:bg-zinc-50/70">
                    <td className="px-4 py-3.5 font-semibold text-zinc-950">{row.name}</td>
                    <td className="px-4 py-3.5 font-mono text-xs text-zinc-600 whitespace-nowrap">
                      {row.type}
                    </td>
                    <td className="px-4 py-3.5 text-zinc-700">{row.impactArea}</td>
                    <td className="px-4 py-3.5 text-zinc-600">{row.whyTheyRank}</td>
                    <td className="px-4 py-3.5 text-zinc-900">{row.metrixraEdge}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Executive Top 6 Problems vs 7 Working Strengths */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="print-avoid-break rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-7">
            <h3 className="text-lg font-bold tracking-tight text-zinc-950">
              Six Highest-Impact Issues (Ranked by Revenue & Visibility Impact)
            </h3>
            <div className="mt-4 divide-y divide-zinc-100">
              {EXECUTIVE_TOP_PROBLEMS.map((item) => (
                <div key={item.rank} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#DC082C] tabular-nums">
                      {item.rank}
                    </span>
                    <h4 className="text-sm font-semibold text-zinc-950">{item.title}</h4>
                  </div>
                  <p className="mt-1 pl-6 text-sm leading-relaxed text-zinc-600">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="print-avoid-break rounded-xl border border-zinc-200 bg-zinc-50 p-6 lg:col-span-5">
            <h3 className="text-lg font-bold tracking-tight text-zinc-950">
              What Is Already Working (7 Foundations to Keep)
            </h3>
            <p className="mt-1 text-xs text-zinc-500">
              Existing assets that accelerate remediation once technical blockers are cleared.
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-700">
              {WORKING_STRENGTHS.map((strength, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="font-mono text-xs font-semibold text-zinc-400 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
