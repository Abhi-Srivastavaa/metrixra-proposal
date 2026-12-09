import { useState } from 'react';
import {
  HEADLINE_SCENARIOS,
  PROJECTION_KPIS_BASE,
  SCENARIO_SEPARATORS,
} from '../data/proposalData';
import { ProjectionChart } from './ProjectionChart';

export function ProjectionSection() {
  const [baselineClicks, setBaselineClicks] = useState<number>(500);

  const safeBaseline = Number.isFinite(baselineClicks) && baselineClicks > 0 ? baselineClicks : 500;

  return (
    <section id="projection" className="border-t border-zinc-200 py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-3xl">
          <div className="text-xs font-medium text-zinc-500">
            03. 6 Months of Execution → 12-Month Growth Outlook
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl text-balance">
            12-Month Organic & AI Citation Projections
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-600">
            Six months of focused execution fixes technical foundations and builds authority assets; the steepest compounding
            payoff arrives in Months 7–12 as pages mature. Stopping after Month 6 forfeits most second-half growth.
          </p>
        </div>

        {/* 3 Scenario Headline Cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="print-avoid-break rounded-xl border border-zinc-200 bg-white p-6">
            <div className="text-xs font-semibold text-amber-700">Conservative Scenario</div>
            <div className="mt-2 font-mono text-4xl font-bold tracking-tight text-zinc-950 tabular-nums">
              ×2.2
            </div>
            <div className="mt-1 text-xs font-medium text-zinc-500">
              non-brand organic clicks vs today, at Month 12
            </div>
            <p className="mt-3 border-t border-zinc-100 pt-3 text-sm text-zinc-600">
              Slower technical implementation, 1–2 pages/month, and report data remains mostly gated.
            </p>
          </div>

          <div className="print-avoid-break rounded-xl border border-zinc-950 bg-zinc-950 p-6 text-white">
            <div className="text-xs font-semibold text-[#FB7185]">Base Case (Recommended Target)</div>
            <div className="mt-2 font-mono text-4xl font-bold tracking-tight text-white tabular-nums">
              ×4.0
            </div>
            <div className="mt-1 text-xs font-medium text-zinc-400">
              non-brand organic clicks vs today, at Month 12
            </div>
            <p className="mt-3 border-t border-zinc-800 pt-3 text-sm text-zinc-300">
              Core fixes shipped in Weeks 1–6, 4–6 pages/month, weekly analyst SME input, and selective free fact pages.
            </p>
          </div>

          <div className="print-avoid-break rounded-xl border border-zinc-200 bg-white p-6">
            <div className="text-xs font-semibold text-emerald-700">Ambitious Scenario</div>
            <div className="mt-2 font-mono text-4xl font-bold tracking-tight text-zinc-950 tabular-nums">
              ×6.5
            </div>
            <div className="mt-1 text-xs font-medium text-zinc-500">
              non-brand organic clicks vs today, at Month 12
            </div>
            <p className="mt-3 border-t border-zinc-100 pt-3 text-sm text-zinc-600">
              Dedicated Weeks 1–4 dev sprint, 6–8 pages/month, monthly refreshed category fact hubs, and active trade PR.
            </p>
          </div>
        </div>

        {/* Interactive Trajectory Chart */}
        <div className="mt-10">
          <ProjectionChart />
        </div>

        {/* Worked Example Interactive Traffic Calculator */}
        <div className="mt-10 rounded-xl border border-zinc-200 bg-zinc-50 p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-5 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h3 className="text-lg font-bold text-zinc-950">
                Worked Example: Monthly Clicks Simulator
              </h3>
              <p className="mt-1 text-sm text-zinc-600">
                Because no Search Console baseline was available at audit time, test your actual monthly non-brand clicks
                below (audit report example defaults to <span className="font-mono font-semibold text-zinc-900">500</span>).
              </p>
            </div>
            <div className="no-print flex items-center gap-3">
              <label htmlFor="baseline-clicks" className="text-xs font-semibold text-zinc-700 whitespace-nowrap">
                Current Monthly Clicks
              </label>
              <input
                id="baseline-clicks"
                type="number"
                min={50}
                max={50000}
                step={50}
                value={baselineClicks}
                onChange={(e) => setBaselineClicks(Number(e.target.value))}
                className="w-28 rounded-lg border border-zinc-300 bg-white px-3 py-2 font-mono text-sm font-semibold text-zinc-950 tabular-nums focus:border-[#DC082C] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-zinc-200 bg-white p-4">
              <div className="text-xs font-semibold text-amber-700">Conservative</div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-xs text-zinc-500">Month 6 (×1.4)</span>
                <span className="font-mono text-base font-semibold text-zinc-900 tabular-nums">
                  {Math.round(safeBaseline * 1.4).toLocaleString('en-IN')} clicks/mo
                </span>
              </div>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="text-xs text-zinc-500">Month 12 (×2.2)</span>
                <span className="font-mono text-lg font-bold text-zinc-950 tabular-nums">
                  {Math.round(safeBaseline * 2.2).toLocaleString('en-IN')} clicks/mo
                </span>
              </div>
            </div>

            <div className="rounded-lg border border-[#DC082C]/40 bg-white p-4">
              <div className="text-xs font-semibold text-[#DC082C]">Base Case</div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-xs text-zinc-500">Month 6 (×2.0)</span>
                <span className="font-mono text-base font-semibold text-zinc-900 tabular-nums">
                  {Math.round(safeBaseline * 2.0).toLocaleString('en-IN')} clicks/mo
                </span>
              </div>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="text-xs text-zinc-500">Month 12 (×4.0)</span>
                <span className="font-mono text-lg font-bold text-[#DC082C] tabular-nums">
                  {Math.round(safeBaseline * 4.0).toLocaleString('en-IN')} clicks/mo
                </span>
              </div>
            </div>

            <div className="rounded-lg border border-zinc-200 bg-white p-4">
              <div className="text-xs font-semibold text-emerald-700">Ambitious</div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-xs text-zinc-500">Month 6 (×2.8)</span>
                <span className="font-mono text-base font-semibold text-zinc-900 tabular-nums">
                  {Math.round(safeBaseline * 2.8).toLocaleString('en-IN')} clicks/mo
                </span>
              </div>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="text-xs text-zinc-500">Month 12 (×6.5)</span>
                <span className="font-mono text-lg font-bold text-emerald-700 tabular-nums">
                  {Math.round(safeBaseline * 6.5).toLocaleString('en-IN')} clicks/mo
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Headline Outlook Table & Base Case KPI Table */}
        <div className="mt-12 grid gap-8">
          <div>
            <h3 className="text-lg font-bold text-zinc-950">
              Headline Outlook: Non-Brand Organic Clicks vs Baseline
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-zinc-950 text-white">
                    <th className="px-4 py-3 text-xs font-semibold">Scenario</th>
                    <th className="px-4 py-3 text-xs font-semibold">Month 3</th>
                    <th className="px-4 py-3 text-xs font-semibold">Month 6</th>
                    <th className="px-4 py-3 text-xs font-semibold">Month 9</th>
                    <th className="px-4 py-3 text-xs font-semibold">Month 12</th>
                    <th className="px-4 py-3 text-xs font-semibold">Key Driver</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {HEADLINE_SCENARIOS.map((row) => (
                    <tr key={row.scenario} className="hover:bg-zinc-50">
                      <td className="px-4 py-3 font-semibold text-zinc-950">{row.scenario}</td>
                      <td className="px-4 py-3 font-mono tabular-nums">{row.m3}</td>
                      <td className="px-4 py-3 font-mono tabular-nums">{row.m6}</td>
                      <td className="px-4 py-3 font-mono tabular-nums">{row.m9}</td>
                      <td className="px-4 py-3 font-mono font-bold text-[#DC082C] tabular-nums">
                        {row.m12}
                      </td>
                      <td className="px-4 py-3 text-zinc-600">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-zinc-950">
              KPI Outlook — Base Case Multipliers & Confidence
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
              <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-zinc-950 text-white">
                    <th className="px-4 py-3 text-xs font-semibold">
                      KPI (Multiple of Baseline Unless Stated)
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold">Month 3</th>
                    <th className="px-4 py-3 text-xs font-semibold">Month 6</th>
                    <th className="px-4 py-3 text-xs font-semibold">Month 9</th>
                    <th className="px-4 py-3 text-xs font-semibold">Month 12</th>
                    <th className="px-4 py-3 text-xs font-semibold">Confidence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {PROJECTION_KPIS_BASE.map((row) => (
                    <tr key={row.kpi} className="hover:bg-zinc-50">
                      <td className="px-4 py-3 font-semibold text-zinc-950">{row.kpi}</td>
                      <td className="px-4 py-3 font-mono tabular-nums">{row.month3}</td>
                      <td className="px-4 py-3 font-mono tabular-nums">{row.month6}</td>
                      <td className="px-4 py-3 font-mono tabular-nums">{row.month9}</td>
                      <td className="px-4 py-3 font-mono font-bold text-zinc-950 tabular-nums">
                        {row.month12}
                      </td>
                      <td className="px-4 py-3 text-xs text-zinc-600">{row.confidence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-zinc-950">
              What Separates the Scenarios (6 Execution Levers)
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-zinc-950 text-white">
                    <th className="px-4 py-3 text-xs font-semibold">Execution Lever</th>
                    <th className="px-4 py-3 text-xs font-semibold">Conservative</th>
                    <th className="px-4 py-3 text-xs font-semibold">Base Case</th>
                    <th className="px-4 py-3 text-xs font-semibold">Ambitious</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {SCENARIO_SEPARATORS.map((row) => (
                    <tr key={row.lever} className="hover:bg-zinc-50">
                      <td className="px-4 py-3 font-semibold text-zinc-950">{row.lever}</td>
                      <td className="px-4 py-3 text-zinc-600">{row.conservative}</td>
                      <td className="px-4 py-3 font-medium text-zinc-900">{row.base}</td>
                      <td className="px-4 py-3 text-zinc-700">{row.ambitious}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
