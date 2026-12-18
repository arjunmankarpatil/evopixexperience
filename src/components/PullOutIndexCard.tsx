import React from 'react';
import { BOOK_SPREADS } from '../data/bookSpreads';

interface PullOutIndexCardProps {
  currentSpread: number;
  onSelectSpread: (index: number) => void;
}

export const PullOutIndexCard: React.FC<PullOutIndexCardProps> = ({
  currentSpread,
  onSelectSpread,
}) => {
  return (
    <aside
      aria-label="Chapter Index Card"
      className="hidden xl:flex flex-col justify-between w-[204px] shrink-0 rounded-2xl bg-[#EAE6DC] text-[#1D1C19] shadow-[0_18px_36px_-10px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.65)] border border-black/10 pl-7 pr-4 py-5 select-none transition-transform duration-300 hover:translate-x-1"
      style={{
        height: '92%',
        marginLeft: '-12px',
        zIndex: 5,
      }}
    >
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-black/10">
          <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-black/75">
            EVOPIX
          </span>
          <span className="font-mono-tech text-[10px] text-black/45">INDEX</span>
        </div>

        <nav aria-label="Book Chapters" className="mt-3 flex flex-col gap-1">
          {BOOK_SPREADS.map((spread) => {
            const isActive = spread.index === currentSpread;
            return (
              <button
                key={spread.code}
                type="button"
                onClick={() => onSelectSpread(spread.index)}
                aria-current={isActive ? 'page' : undefined}
                className={`group flex items-center justify-between w-full text-left px-2 py-1.5 rounded-lg text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#1D1C19] text-[#F6F2E9] font-semibold shadow-sm'
                    : 'text-black/65 hover:bg-black/8 hover:text-black'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <span
                    className={`font-mono-tech text-[10px] ${
                      isActive ? 'text-[#F66D69]' : 'text-black/40 group-hover:text-black/70'
                    }`}
                  >
                    {spread.code}
                  </span>
                  <span className="truncate tracking-wide">{spread.shortLabel}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`w-1.5 h-1.5 rounded-full shrink-0 transition-opacity ${
                    isActive ? 'bg-[#F66D69] opacity-100' : 'bg-black/25 opacity-0 group-hover:opacity-60'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom perforated metric strip matching reference card */}
      <div className="pt-3 border-t border-black/10 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono-tech text-black/55">
          <span>OFFLINE</span>
          <span className="text-black/85 font-semibold">100%</span>
        </div>
        <div className="flex items-center gap-1" aria-hidden="true">
          {BOOK_SPREADS.map((s) => (
            <span
              key={`bar-${s.code}`}
              className={`h-2.5 flex-1 rounded-[2px] transition-colors ${
                s.index <= currentSpread ? 'bg-[#1D1C19]/80' : 'bg-black/12'
              }`}
            />
          ))}
        </div>
        <div className="flex items-center justify-between text-[9px] font-mono-tech tracking-wider text-black/50">
          <span>0 UPLOADS</span>
          <span>8 LANGS</span>
        </div>
      </div>
    </aside>
  );
};
