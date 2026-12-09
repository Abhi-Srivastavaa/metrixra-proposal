import { Check, Download, FileText, Printer, X } from 'lucide-react';
import { PROPOSAL_META } from '../data/proposalData';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloadHtml: () => void;
  onDownloadMarkdown: () => void;
  onPrintPdf: () => void;
  downloadSuccess: string | null;
}

export function DownloadModal({
  isOpen,
  onClose,
  onDownloadHtml,
  onDownloadMarkdown,
  onPrintPdf,
  downloadSuccess,
}: DownloadModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
    >
      <div className="w-full max-w-lg rounded-xl border border-zinc-200 bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-4">
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/logo-zapack-linkedin-new_6e149cc7.png"
              alt="Zapack Logo"
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded-full object-contain"
            />
            <div>
              <h3 id="export-modal-title" className="text-lg font-bold text-zinc-950">
                Download Complete Proposal
              </h3>
              <p className="text-xs text-zinc-500">
                Zapack × {PROPOSAL_META.client} · Includes all 40 gaps, projections & pricing
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close download modal"
            className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-3">
          <button
            type="button"
            onClick={onDownloadHtml}
            className="flex w-full items-center justify-between gap-4 rounded-xl border border-[#DC082C] bg-[#DC082C] px-4 py-3.5 text-left text-white transition-colors hover:bg-[#b80624] cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold">Complete Standalone Proposal (.html)</div>
                <div className="text-xs text-rose-100">
                  Offline-ready document with embedded logo, SVG chart, all 40 gaps, roadmap & ₹45,000/mo pricing
                </div>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onPrintPdf}
            className="flex w-full items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white px-4 py-3.5 text-left text-zinc-950 transition-colors hover:bg-zinc-50 cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Printer className="h-5 w-5 shrink-0 text-zinc-700" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold">Print or Save Complete PDF</div>
                <div className="text-xs text-zinc-500">
                  Automatically expands all 40 audit rows and charts formatted cleanly for A4 PDF output
                </div>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onDownloadMarkdown}
            className="flex w-full items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white px-4 py-3.5 text-left text-zinc-950 transition-colors hover:bg-zinc-50 cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 shrink-0 text-zinc-700" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold">Executive Proposal Brief (.md)</div>
                <div className="text-xs text-zinc-500">
                  Lightweight Markdown text summary ready for Notion, Google Docs, or email sharing
                </div>
              </div>
            </div>
          </button>
        </div>

        {downloadSuccess && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{downloadSuccess}</span>
          </div>
        )}
      </div>
    </div>
  );
}
