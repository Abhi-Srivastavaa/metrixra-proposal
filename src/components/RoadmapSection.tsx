import {
  ACTION_PLAN,
  NINETY_DAY_KPIS,
  PHASE_TIMELINE,
  RECOMMENDED_NEXT_STEPS,
  RISKS_AND_CAVEATS,
  VERIFY_BEFORE_ACTING,
} from '../data/proposalData';

export function RoadmapSection() {
  const horizons = [
    'Weeks 0–2: Stop the Damage',
    'Weeks 2–6: Build the Foundation',
    'Weeks 6–12: Win Citations',
  ] as const;

  return (
    <section id="roadmap" className="border-t border-zinc-200 bg-zinc-50/50 py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-3xl">
          <div className="text-xs font-medium text-zinc-500">
            04. Execution Plan, Governance & Measurement
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl text-balance">
            Prioritised 15-Step Roadmap & 90-Day KPI Targets
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-600">
            Sequenced to eliminate brand-hijacking clones first, rebuild commercial report templates and E-E-A-T
            second, and win recurring AI and trade citations third.
          </p>
        </div>

        {/* 3 Horizons Action Plan */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {horizons.map((horizon, hIdx) => {
            const steps = ACTION_PLAN.filter((a) => a.horizon === horizon);
            return (
              <div
                key={horizon}
                className="print-avoid-break rounded-xl border border-zinc-200 bg-white p-6"
              >
                <div className="border-b border-zinc-200 pb-3">
                  <div className="font-mono text-xs font-bold text-[#DC082C]">
                    Phase 0{hIdx + 1}
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-zinc-950">{horizon}</h3>
                </div>

                <div className="mt-4 space-y-4">
                  {steps.map((step) => (
                    <div key={step.step} className="border-b border-zinc-100 pb-3.5 last:border-0 last:pb-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-zinc-950">
                          <span className="font-mono text-[#DC082C] mr-1.5 tabular-nums">
                            {String(step.step).padStart(2, '0')}.
                          </span>
                          {step.title}
                        </span>
                        <span className="font-mono text-[11px] text-zinc-400 shrink-0">
                          {step.refs}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-600">{step.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* 5-Phase 12-Month Progression */}
        <div className="mt-12">
          <h3 className="text-lg font-bold text-zinc-950">
            What Happens When: 12-Month Progression
          </h3>
          <div className="mt-3 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
            <table className="w-full min-w-[740px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-zinc-950 text-white">
                  <th className="w-40 px-4 py-3 text-xs font-semibold">Phase</th>
                  <th className="px-4 py-3 text-xs font-semibold">Core Work Delivered</th>
                  <th className="px-4 py-3 text-xs font-semibold">Expected Observable Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {PHASE_TIMELINE.map((row) => (
                  <tr key={row.phase} className="align-top hover:bg-zinc-50">
                    <td className="px-4 py-3.5">
                      <div className="font-mono text-xs font-bold text-[#DC082C]">{row.phase}</div>
                      <div className="mt-0.5 font-semibold text-zinc-950">{row.title}</div>
                    </td>
                    <td className="px-4 py-3.5 text-zinc-700 leading-relaxed">{row.work}</td>
                    <td className="px-4 py-3.5 text-zinc-600 leading-relaxed">
                      {row.whatYouShouldSee}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 90-Day KPI Progress Targets */}
        <div className="mt-12">
          <h3 className="text-lg font-bold text-zinc-950">
            How We Measure Progress (90-Day Scorecard)
          </h3>
          <div className="mt-3 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
            <table className="w-full min-w-[660px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-zinc-950 text-white">
                  <th className="px-4 py-3 text-xs font-semibold">KPI</th>
                  <th className="px-4 py-3 text-xs font-semibold">Audit Baseline</th>
                  <th className="px-4 py-3 text-xs font-semibold">Target (90 Days)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {NINETY_DAY_KPIS.map((row) => (
                  <tr key={row.kpi} className="hover:bg-zinc-50">
                    <td className="px-4 py-3 font-semibold text-zinc-950">{row.kpi}</td>
                    <td className="px-4 py-3 text-zinc-600">{row.baseline}</td>
                    <td className="px-4 py-3 font-mono font-semibold text-[#DC082C]">
                      {row.target90Days}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Verification Checklist + Risks & Caveats */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="print-avoid-break rounded-xl border border-zinc-200 bg-white p-6">
            <h3 className="text-lg font-bold text-zinc-950">
              6 Items to Verify Before Implementation
            </h3>
            <p className="mt-1 text-xs text-zinc-500">
              First-week technical confirmation checklist prior to deploying template changes.
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-700">
              {VERIFY_BEFORE_ACTING.map((item, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="font-mono text-xs font-bold text-[#DC082C] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-zinc-200 pt-5">
              <h4 className="text-sm font-bold text-zinc-950">
                5 Recommended Immediate Next Steps
              </h4>
              <ol className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-600">
                {RECOMMENDED_NEXT_STEPS.map((step, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="font-mono font-bold text-zinc-900 tabular-nums">
                      {idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="print-avoid-break rounded-xl border border-zinc-200 bg-white p-6">
            <h3 className="text-lg font-bold text-zinc-950">
              Forecast Risks, Assumptions & Caveats
            </h3>
            <p className="mt-1 text-xs text-zinc-500">
              Key boundaries governing the 12-month scenario estimates.
            </p>
            <div className="mt-4 divide-y divide-zinc-100">
              {RISKS_AND_CAVEATS.map((risk) => (
                <div key={risk.title} className="py-3 first:pt-0 last:pb-0">
                  <div className="text-sm font-semibold text-zinc-950">{risk.title}</div>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-600">{risk.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
