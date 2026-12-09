/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { DECK_PAGES, DeckPages } from './components/DeckPages';
import { DownloadModal } from './components/DownloadModal';
import { PROPOSAL_META } from './data/proposalData';
import {
  downloadCompleteHtmlProposal,
  downloadMarkdownProposal,
  triggerPrintProposal,
} from './utils/exportProposal';

function getInitialPageId(): string {
  if (typeof window === 'undefined') return 'overview';
  const hashId = window.location.hash.replace(/^#/, '');
  const found = DECK_PAGES.find((p) => p.id === hashId);
  return found ? found.id : 'overview';
}

export default function App() {
  const [activeId, setActiveId] = useState<string>(getInitialPageId);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const activeIndex = Math.max(
    0,
    DECK_PAGES.findIndex((p) => p.id === activeId)
  );
  const activePage = DECK_PAGES[activeIndex] ?? DECK_PAGES[0];

  const navigate = useCallback((id: string) => {
    const valid = DECK_PAGES.some((p) => p.id === id) ? id : 'overview';
    setActiveId(valid);
    setMobileMenuOpen(false);
    if (window.location.hash !== `#${valid}`) {
      window.history.replaceState(null, '', `#${valid}`);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hashId = window.location.hash.replace(/^#/, '');
      if (DECK_PAGES.some((p) => p.id === hashId)) {
        setActiveId(hashId);
        setMobileMenuOpen(false);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setModalOpen(false);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleDownloadHtml = async () => {
    await downloadCompleteHtmlProposal();
    setDownloadSuccess('Downloaded Zapack-Metrixra-SEO-AEO-GEO-Proposal.html');
    setTimeout(() => setDownloadSuccess(null), 5000);
  };

  const handleDownloadMarkdown = () => {
    downloadMarkdownProposal();
    setDownloadSuccess('Downloaded Zapack-Metrixra-SEO-AEO-GEO-Proposal.md');
    setTimeout(() => setDownloadSuccess(null), 5000);
  };

  const handlePrintPdf = () => {
    setModalOpen(false);
    setTimeout(() => {
      triggerPrintProposal();
    }, 150);
  };

  const proposalPages = DECK_PAGES.filter((p) => p.group === 'Proposal');
  const researchPages = DECK_PAGES.filter((p) => p.group === 'Research');

  const renderNavGroups = () => (
    <>
      <div className="flex flex-col gap-0.5">
        <h4 className="mb-1 mt-1 font-mono text-[10.5px] font-medium uppercase tracking-widest text-zinc-500">
          Proposal
        </h4>
        {proposalPages.map((p) => {
          const isActive = p.id === activeId;
          return (
            <a
              key={p.id}
              href={`#${p.id}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigate(p.id);
              }}
              className={`flex items-baseline gap-2 rounded-md px-2 py-1.5 text-[13.5px] transition-colors ${
                isActive
                  ? 'bg-[#FFF1F3] font-semibold text-[#9F0720]'
                  : 'text-zinc-700 hover:bg-zinc-200/70 hover:text-zinc-950'
              }`}
            >
              <span
                className={`min-w-[20px] font-mono text-[11px] tabular-nums ${
                  isActive ? 'text-[#DC082C]' : 'text-zinc-400'
                }`}
              >
                {p.code}
              </span>
              <span className="truncate">{p.title}</span>
              {p.count && (
                <span className="ml-auto font-mono text-[10.5px] text-zinc-400">{p.count}</span>
              )}
            </a>
          );
        })}
      </div>

      <div className="flex flex-col gap-0.5">
        <h4 className="mb-1 mt-2 font-mono text-[10.5px] font-medium uppercase tracking-widest text-zinc-500">
          Research
        </h4>
        {researchPages.map((p) => {
          const isActive = p.id === activeId;
          return (
            <a
              key={p.id}
              href={`#${p.id}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigate(p.id);
              }}
              className={`flex items-baseline gap-2 rounded-md px-2 py-1.5 text-[13.5px] transition-colors ${
                isActive
                  ? 'bg-[#FFF1F3] font-semibold text-[#9F0720]'
                  : 'text-zinc-700 hover:bg-zinc-200/70 hover:text-zinc-950'
              }`}
            >
              <span
                className={`min-w-[20px] font-mono text-[11px] tabular-nums ${
                  isActive ? 'text-[#DC082C]' : 'text-zinc-400'
                }`}
              >
                {p.code}
              </span>
              <span className="truncate">{p.title}</span>
              {p.count && (
                <span className="ml-auto font-mono text-[10.5px] text-zinc-400">{p.count}</span>
              )}
            </a>
          );
        })}
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#F6F6F7] text-zinc-950">
      <div className="deck-shell">
        {/* Left Sticky Sidebar */}
        <aside className="deck-side no-print" aria-label="Proposal Sections">
          <div className="flex items-center gap-2.5 border-b border-zinc-200 pb-3">
            <img
              src="/assets/aistudio/logo-zapack-linkedin-new_6e149cc7.png"
              alt="Zapack Logo"
              referrerPolicy="no-referrer"
              className="h-8 w-8 rounded-full bg-white object-contain"
            />
            <div className="min-w-0">
              <div className="font-display text-sm font-extrabold tracking-tight text-zinc-950 truncate">
                Zapack × Metrixra
              </div>
              <div className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-500">
                SEO-First Strategy
              </div>
            </div>
          </div>

          <nav className="flex flex-col gap-1">{renderNavGroups()}</nav>

          {/* Progress Indicator */}
          <div className="pt-1">
            <div className="font-mono text-[11px] text-zinc-500 tabular-nums">
              Page {activeIndex + 1} of {DECK_PAGES.length}
            </div>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-zinc-200">
              <div
                className="h-full bg-[#DC082C] transition-all duration-200"
                style={{ width: `${((activeIndex + 1) / DECK_PAGES.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Ask Card + Complete Download */}
          <div className="rounded-xl bg-zinc-950 p-3.5 text-white border-t-2 border-[#DC082C]">
            <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-zinc-400">
              The Ask
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-200">
              Approve the Weeks 0–6 SEO remediation sprint first—removing clone domains, fixing metadata, and expanding
              the 16 report pages.
            </p>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#DC082C] px-3 py-2 text-xs font-semibold text-white hover:bg-[#b80624] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Proposal</span>
            </button>
          </div>
        </aside>

        {/* Main Column */}
        <div className="min-w-0">
          {/* Mobile Sticky Pagebar */}
          <div className="deck-pagebar no-print">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => activeIndex > 0 && navigate(DECK_PAGES[activeIndex - 1].id)}
              aria-label="Previous page"
              className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-900 disabled:opacity-40 cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              className="flex min-w-0 flex-1 items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-left cursor-pointer"
            >
              <span className="truncate text-sm font-semibold text-zinc-950">
                {activePage.title}
              </span>
              <span className="font-mono text-[11px] text-zinc-500 shrink-0 tabular-nums">
                {activeIndex + 1} of {DECK_PAGES.length} ▾
              </span>
            </button>
            <button
              type="button"
              disabled={activeIndex === DECK_PAGES.length - 1}
              onClick={() =>
                activeIndex < DECK_PAGES.length - 1 && navigate(DECK_PAGES[activeIndex + 1].id)
              }
              aria-label="Next page"
              className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-900 disabled:opacity-40 cursor-pointer"
            >
              →
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              aria-label="Download Proposal"
              className="rounded-lg bg-[#DC082C] px-2.5 py-1.5 text-white cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
            </button>

            {mobileMenuOpen && (
              <div className="absolute left-4 right-4 top-full z-40 mt-2 max-h-[70vh] overflow-y-auto rounded-xl border border-zinc-200 bg-white p-3 shadow-xl">
                {renderNavGroups()}
              </div>
            )}
          </div>

          {mobileMenuOpen && (
            <div
              className="no-print fixed inset-0 z-20 bg-black/25"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
          )}

          {/* Print Cover Header (visible only when printing PDF) */}
          <div className="print-only hidden mb-6 border-b-2 border-zinc-950 pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/aistudio/logo-zapack-linkedin-new_6e149cc7.png"
                  alt="Zapack"
                  className="h-10 w-10 rounded-full object-contain"
                />
                <div>
                  <div className="font-display text-lg font-extrabold">Zapack × Metrix Research & Analytics</div>
                  <div className="text-xs text-zinc-600">
                    SEO-First Strategy, AEO & GEO Proposal
                  </div>
                </div>
              </div>
              <div className="text-right text-xs text-zinc-600">
                <div>{PROPOSAL_META.domain}</div>
                <div>{PROPOSAL_META.preparedDate}</div>
              </div>
            </div>
          </div>

          <DeckPages
            activeId={activeId}
            onNavigate={navigate}
            onOpenDownload={() => setModalOpen(true)}
            onDownloadHtml={handleDownloadHtml}
            onDownloadMarkdown={handleDownloadMarkdown}
            onPrintPdf={handlePrintPdf}
            downloadSuccess={downloadSuccess}
          />
        </div>
      </div>

      <DownloadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onDownloadHtml={handleDownloadHtml}
        onDownloadMarkdown={handleDownloadMarkdown}
        onPrintPdf={handlePrintPdf}
        downloadSuccess={downloadSuccess}
      />
    </div>
  );
}
