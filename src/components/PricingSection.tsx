import { Check, Download, FileText, Printer } from 'lucide-react';
import { PROPOSAL_META, ZAPACK_RETAINER_BREAKDOWN } from '../data/proposalData';

interface PricingSectionProps {
  onDownloadHtml: () => void;
  onDownloadMarkdown: () => void;
  onPrintPdf: () => void;
  downloadSuccess: string | null;
}

export function PricingSection({
  onDownloadHtml,
  onDownloadMarkdown,
  onPrintPdf,
  downloadSuccess,
}: PricingSectionProps) {
  return (
    <section id="pricing" className="border-t border-zinc-200 bg-zinc-950 py-16 text-white lg:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Top Commercial Summary */}
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/logo-zapack-linkedin-new_6e149cc7.png"
                alt="Zapack Brand Seal"
                referrerPolicy="no-referrer"
                className="h-11 w-11 rounded-full bg-white p-0.5 object-contain"
              />
              <div className="text-xs font-medium text-zinc-400">
                05. Commercial Proposal · Zapack Agency Retainer
              </div>
            </div>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Full-Stack SEO, AEO & GEO Execution for {PROPOSAL_META.client}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300">
              One dedicated monthly retainer covers technical clone remediation, full schema architecture,
              Market Pulse report expansion, sub-category landing pages, primary-source GEO citation hubs, and
              weekly AI-prompt benchmarking across ChatGPT, Perplexity, Gemini, and Google.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 sm:p-7 lg:col-span-5">
            <div className="h-1 w-14 rounded-full bg-[#DC082C]" />
            <div className="mt-4 text-xs font-medium text-zinc-400">
              Monthly SEO, AEO & GEO Retainer
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-mono text-4xl font-extrabold tracking-tight text-white tabular-nums">
                {PROPOSAL_META.monthlyRetainerFormatted}
              </span>
              <span className="text-sm text-zinc-400">{PROPOSAL_META.currencyNote}</span>
            </div>

            <div className="mt-4 space-y-2 border-t border-zinc-800 pt-4 text-xs text-zinc-300">
              <div className="flex items-center justify-between">
                <span>6-Month Core Programme (Months 1–6)</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {PROPOSAL_META.sixMonthTotalFormatted}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Months 7–12 Compounding Cadence</span>
                <span className="font-mono text-zinc-300 tabular-nums">
                  {PROPOSAL_META.monthlyRetainerFormatted} / mo (optional)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Target M12 Non-Brand Clicks (Base Case)</span>
                <span className="font-mono font-semibold text-[#FB7185] tabular-nums">
                  ×4.0 (×6.5 Ambitious)
                </span>
              </div>
            </div>

            {/* Complete Proposal Download Buttons */}
            <div className="no-print mt-6 space-y-2.5">
              <button
                type="button"
                onClick={onDownloadHtml}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#DC082C] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#b80624] cursor-pointer whitespace-nowrap"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Complete Proposal (HTML)</span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onPrintPdf}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 cursor-pointer whitespace-nowrap"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onDownloadMarkdown}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 cursor-pointer whitespace-nowrap"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Brief (.md)</span>
                </button>
              </div>

              {downloadSuccess && (
                <div className="flex items-center gap-2 rounded-lg border border-emerald-800 bg-emerald-950/60 px-3 py-2 text-xs text-emerald-300">
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{downloadSuccess}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Scope Breakdown */}
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {ZAPACK_RETAINER_BREAKDOWN.map((item) => (
            <div
              key={item.pillar}
              className="print-avoid-break rounded-xl border border-zinc-800 bg-zinc-900/70 p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-800 pb-3">
                <h3 className="text-base font-bold text-white">{item.pillar}</h3>
                <span className="font-mono text-xs text-[#FB7185]">{item.allocation}</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-300">
                {item.deliverables.map((del) => (
                  <li key={del} className="flex gap-2.5">
                    <span className="font-mono text-[#DC082C]" aria-hidden="true">
                      —
                    </span>
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
