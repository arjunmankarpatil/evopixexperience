import React from 'react';

const HORIZONTAL_TICKS = Array.from({ length: 24 }, (_, i) => i + 1);
const VERTICAL_TICKS = Array.from({ length: 10 }, (_, i) => i + 1);

export const CuttingMatBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="cutting-mat-surface pointer-events-none fixed inset-0 overflow-hidden select-none"
    >
      {/* Outer white architectural perimeter frame */}
      <div className="absolute top-12 bottom-10 left-4 right-4 sm:top-14 sm:bottom-11 sm:left-8 sm:right-8 lg:top-14 lg:bottom-12 lg:left-11 lg:right-11 border border-white/30">
        {/* Top horizontal ruler ticks */}
        <div className="hidden md:flex absolute -top-5 left-0 right-0 justify-between px-4 text-[10px] font-mono-tech text-white/55">
          {HORIZONTAL_TICKS.map((n) => (
            <span
              key={`top-${n}`}
              className={n === 23 ? 'text-white/90 font-semibold' : undefined}
            >
              {n}
            </span>
          ))}
        </div>

        {/* Bottom horizontal ruler ticks */}
        <div className="hidden md:flex absolute -bottom-5 left-0 right-0 justify-between px-4 text-[10px] font-mono-tech text-white/55">
          {HORIZONTAL_TICKS.map((n) => (
            <span
              key={`bot-${n}`}
              className={n === 23 ? 'text-white/90 font-semibold' : undefined}
            >
              {n}
            </span>
          ))}
        </div>

        {/* Left vertical ruler ticks */}
        <div className="hidden md:flex absolute top-0 bottom-0 -left-6 flex-col justify-between py-6 text-[10px] font-mono-tech text-white/55">
          {VERTICAL_TICKS.map((n) => (
            <span key={`left-${n}`}>{n}</span>
          ))}
        </div>

        {/* Right vertical ruler ticks */}
        <div className="hidden md:flex absolute top-0 bottom-0 -right-6 flex-col justify-between py-6 text-[10px] font-mono-tech text-white/55">
          {VERTICAL_TICKS.map((n) => (
            <span key={`right-${n}`}>{n}</span>
          ))}
        </div>

        {/* Fine corner crosshairs */}
        <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-white/55" />
        <div className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-white/55" />
        <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-white/55" />
        <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-white/55" />

        {/* Subtle mat tick notches along top & bottom edges */}
        <div
          className="hidden sm:block absolute inset-x-0 top-0 h-2 opacity-35"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to right, rgba(255,255,255,0.65) 0 1px, transparent 1px 14px)',
          }}
        />
        <div
          className="hidden sm:block absolute inset-x-0 bottom-0 h-2 opacity-35"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to right, rgba(255,255,255,0.65) 0 1px, transparent 1px 14px)',
          }}
        />
      </div>

      {/* Bottom-left architectural imprint neatly below mat frame */}
      <div className="hidden sm:flex absolute bottom-2 left-8 lg:left-11 items-center gap-2.5 text-[10px] font-mono-tech tracking-[0.22em] text-white/45">
        <span>EVOPIX.IN</span>
        <span aria-hidden="true">·</span>
        <span>OFFLINE STUDIO EDITION</span>
      </div>
    </div>
  );
};
