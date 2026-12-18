import { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, Share2, Sun } from 'lucide-react';
import { BOOK_SPREADS } from './data/bookSpreads';
import { parseInitialSpreadFromUrl } from './utils/bookPhysics';
import { CuttingMatBackground } from './components/CuttingMatBackground';
import { LeafShadowsOverlay } from './components/LeafShadowsOverlay';
import { InteractiveBook } from './components/InteractiveBook';
import { ShareModal } from './components/ShareModal';

export default function App() {
  const [currentSpread, setCurrentSpread] = useState<number>(() =>
    typeof window !== 'undefined' ? parseInitialSpreadFromUrl(window.location.search) : 1
  );
  const [showShadows, setShowShadows] = useState(true);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isMobileIndexOpen, setIsMobileIndexOpen] = useState(false);

  // Sync URL ?page= query cleanly without reloading
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('page', String(currentSpread));
    window.history.replaceState({}, '', url.toString());
  }, [currentSpread]);

  const activeSpreadMeta = BOOK_SPREADS[currentSpread] ?? BOOK_SPREADS[1];

  return (
    <div
      data-current-spread={currentSpread}
      className="relative w-screen h-screen overflow-hidden"
    >
      {/* Architectural Green Cutting Mat */}
      <CuttingMatBackground />

      {/* Top Floating Chrome (matching the screenshot's restrained corner controls) */}
      <header className="fixed top-2.5 left-4 right-4 sm:top-2.5 sm:left-7 sm:right-7 z-40 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2.5 pointer-events-auto">
          <button
            type="button"
            onClick={() => setCurrentSpread(0)}
            aria-label="Go to book cover"
            title="Book Cover"
            className="w-10 h-10 rounded-full bg-black/45 hover:bg-black/65 text-white border border-white/15 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer shadow-lg"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsMobileIndexOpen((v) => !v)}
            aria-expanded={isMobileIndexOpen}
            aria-label="Open chapter index"
            className="xl:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/45 hover:bg-black/65 text-white text-xs font-medium border border-white/15 backdrop-blur-md transition-colors cursor-pointer shadow-lg whitespace-nowrap"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>
              {activeSpreadMeta.code} · {activeSpreadMeta.shortLabel}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={() => setShowShadows((s) => !s)}
            aria-pressed={showShadows}
            aria-label={showShadows ? 'Hide leaf shadows' : 'Show leaf shadows'}
            title={showShadows ? 'Hide leaf shadows' : 'Show leaf shadows'}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-black/40 hover:bg-black/60 text-white/85 text-xs font-medium border border-white/15 backdrop-blur-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <Sun className="w-3.5 h-3.5" />
            <span>{showShadows ? 'Shadows On' : 'Shadows Off'}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsShareOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/45 hover:bg-black/65 text-white text-xs font-medium border border-white/15 backdrop-blur-md transition-colors cursor-pointer shadow-lg whitespace-nowrap"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>
      </header>

      {/* Mobile / Compact Viewport Chapter Index Drawer */}
      {isMobileIndexOpen && (
        <div
          role="dialog"
          aria-label="Chapters"
          className="xl:hidden fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          onClick={() => setIsMobileIndexOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-[#EAE6DC] text-[#1D1C19] p-5 shadow-2xl border border-black/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-black/10">
              <span className="font-mono-tech text-xs font-semibold">EVOPIX CHAPTERS</span>
              <button
                type="button"
                onClick={() => setIsMobileIndexOpen(false)}
                className="text-xs font-medium text-black/60 hover:text-black cursor-pointer"
              >
                Close
              </button>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-1.5">
              {BOOK_SPREADS.map((sp) => (
                <button
                  key={sp.code}
                  type="button"
                  onClick={() => {
                    setCurrentSpread(sp.index);
                    setIsMobileIndexOpen(false);
                  }}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs text-left transition-colors cursor-pointer ${
                    sp.index === currentSpread
                      ? 'bg-[#1D1C19] text-white font-semibold'
                      : 'hover:bg-black/8 text-black/80'
                  }`}
                >
                  <span>
                    <span className="font-mono-tech mr-2 opacity-60">{sp.code}</span>
                    {sp.title}
                  </span>
                  <span className="font-mono-tech text-[10px] opacity-60">{sp.shortLabel}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Interactive 3D Book */}
      <main className="w-full h-full">
        <InteractiveBook
          currentSpread={currentSpread}
          onSpreadChange={setCurrentSpread}
          onOpenShare={() => setIsShareOpen(true)}
        />
      </main>

      {/* Bottom Discrete Swipe Hint & Page Dots */}
      <footer className="fixed bottom-5 sm:bottom-2 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 pointer-events-auto">
        <span className="hidden md:inline font-mono-tech text-[10px] tracking-wider text-white/55 select-none">
          DRAG PAGE OR PRESS ← →
        </span>
        <div className="flex items-center gap-1.5" role="navigation" aria-label="Page indicators">
          {BOOK_SPREADS.map((sp) => (
            <button
              key={`dot-${sp.code}`}
              type="button"
              onClick={() => setCurrentSpread(sp.index)}
              aria-label={`Jump to spread ${sp.code}: ${sp.title}`}
              aria-current={sp.index === currentSpread ? 'page' : undefined}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                sp.index === currentSpread
                  ? 'w-5 bg-white'
                  : 'w-1.5 bg-white/35 hover:bg-white/65'
              }`}
            />
          ))}
        </div>
      </footer>

      {/* Dappled Leaf Shadows Across Mat & Book */}
      <LeafShadowsOverlay visible={showShadows} />

      {/* Share Modal */}
      <ShareModal
        isOpen={isShareOpen}
        currentSpread={currentSpread}
        spreadTitle={activeSpreadMeta.title}
        onClose={() => setIsShareOpen(false)}
      />
    </div>
  );
}
