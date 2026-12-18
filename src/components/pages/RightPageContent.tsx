import React from 'react';
import { ArrowRight, ExternalLink, Layers, Sparkles } from 'lucide-react';
import {
  ASSISTANT_COMMANDS,
  NINE_REASONS,
  OFFLINE_LANGUAGES,
} from '../../data/bookSpreads';
import { InteractivePageState } from './LeftPageContent';

interface RightPageContentProps {
  spreadIndex: number;
  state: InteractivePageState;
  onJumpToSpread: (index: number) => void;
  onOpenShare: () => void;
}

const stopDrag = (e: React.PointerEvent) => {
  e.stopPropagation();
};

const PITCH_LINES = [
  '“Photoshop power, on your phone, without the internet.”',
  '“Free AI that never uploads your photos.”',
  '“Edit photos, make passport photos, PDFs and presentations in one app.”',
  '“Easy for beginners, powerful for designers.”',
];

export const RightPageContent: React.FC<RightPageContentProps> = ({
  spreadIndex,
  state,
  onJumpToSpread,
  onOpenShare,
}) => {
  const activeAssistant =
    ASSISTANT_COMMANDS[state.selectedAssistantIdx] ?? ASSISTANT_COMMANDS[0];
  const activeLang =
    OFFLINE_LANGUAGES.find((l) => l.code === state.selectedLangCode) ?? OFFLINE_LANGUAGES[0];

  switch (spreadIndex) {
    case 0:
      return (
        <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-10 text-[#F8FAFC]">
          <div className="flex items-center justify-between text-xs font-mono-tech text-white/60">
            <span>EVOPIX.IN</span>
            <span>OFFLINE STUDIO</span>
          </div>

          <div className="my-auto space-y-6">
            <div className="w-12 h-12 rounded-xl bg-[#F59E0B] text-[#162F6B] flex items-center justify-center shadow-lg">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-white">
                EvoPix
              </h1>
              <p className="mt-2 text-base text-white/80 leading-relaxed max-w-sm">
                A complete Photoshop-style photo editor, on-phone AI studio, and daily-jobs toolkit
                for Android.
              </p>
            </div>

            <button
              type="button"
              onPointerDown={stopDrag}
              onClick={() => onJumpToSpread(1)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F66D69] text-[#1F1B18] text-sm font-semibold hover:bg-[#fb7e7a] transition-colors cursor-pointer shadow-md whitespace-nowrap"
            >
              <span>Open Spread 01</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="text-[11px] font-mono-tech text-white/55">
            Swipe or drag any corner to flip pages →
          </div>
        </div>
      );

    case 1:
      return (
        <div className="relative h-full flex flex-col justify-between p-6 sm:p-8 lg:p-10 pr-10 text-[#1F1B18]">
          {/* Vertical perforated edge lettering matching screenshot */}
          <div
            aria-hidden="true"
            className="vertical-perforated-text absolute right-3 top-6 bottom-6 flex items-center justify-center font-mono-tech text-[11px] font-semibold text-black/35 select-none pointer-events-none"
          >
            EVOPIX
          </div>

          <div>
            <div className="h-px w-full bg-[#1F1B18]/25 mb-5" />
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-[#1F1B18]">
                100%
              </span>
              <span className="font-editorial text-base sm:text-lg text-[#1F1B18]/85">
                on-phone studio
              </span>
            </div>
          </div>

          <div className="my-auto space-y-3">
            <p className="font-mono-tech text-[11px] tracking-wider text-[#1F1B18]/65">
              WHY CREATORS SWITCH
            </p>
            <ul className="space-y-2.5">
              {PITCH_LINES.map((line, i) => (
                <li
                  key={i}
                  className="text-xs sm:text-sm leading-snug text-[#1F1B18]/90 pb-2 border-b last:border-b-0 border-black/12"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-black/15 text-[#1F1B18]">
            <div>
              <div className="font-mono-tech text-lg font-bold">2</div>
              <div className="text-[11px] text-[#1F1B18]/75">Classic &amp; Pro</div>
            </div>
            <div>
              <div className="font-mono-tech text-lg font-bold">150+</div>
              <div className="text-[11px] text-[#1F1B18]/75">AI object types</div>
            </div>
            <div>
              <div className="font-mono-tech text-lg font-bold">8</div>
              <div className="text-[11px] text-[#1F1B18]/75">Offline languages</div>
            </div>
          </div>
        </div>
      );

    case 2:
      return (
        <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-9 text-[#1C1B18]">
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-black/60">
              <span>02 · PRO LAYOUT</span>
              <span>FOR DESIGNERS</span>
            </div>
            <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold tracking-tight">
              Photoshop Touch Workspace
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-black/70 leading-relaxed">
              Customizable between Original, Organized, or Custom—choose every visible tool.
            </p>
          </div>

          {/* Schematic Mini Workspace Blueprint */}
          <div className="my-3 rounded-xl bg-[#181A1F] text-white p-3.5 border border-black/20 shadow-inner space-y-2.5">
            <div className="flex items-center justify-between text-[10px] font-mono-tech text-white/60 border-b border-white/10 pb-2">
              <span>TOP PANELS:</span>
              <span className="text-white/90">Select · Adjust · Correct · Grade · Filters · Crop</span>
            </div>
            <div className="grid grid-cols-[92px_1fr_82px] gap-2 min-h-[130px]">
              <div className="rounded-lg bg-white/6 p-2 text-[10px] font-mono-tech text-white/75 space-y-1">
                <div className="text-white/45 text-[9px]">TOOLS</div>
                <div>Brush · Eraser</div>
                <div>Fill · Gradient</div>
                <div>Text · Shapes</div>
                <div>Box · Lasso</div>
                <div>Wand · Clone</div>
                <div>Heal · Snap</div>
              </div>
              <div className="rounded-lg bg-gradient-to-br from-[#2A2F3D] to-[#1D2029] border border-white/10 flex flex-col items-center justify-center p-2 text-center">
                <div className="w-12 h-12 rounded-lg border border-dashed border-amber-400/60 flex items-center justify-center text-[10px] font-mono-tech text-amber-300">
                  CANVAS
                </div>
                <span className="mt-2 text-[10px] text-white/60">
                  Real Layers &amp; Masks
                </span>
              </div>
              <div className="rounded-lg bg-white/6 p-2 text-[10px] font-mono-tech text-white/75 space-y-1.5">
                <div className="text-white/45 text-[9px]">LAYERS</div>
                <div className="px-1.5 py-1 rounded bg-white/12 text-white">Text</div>
                <div className="px-1.5 py-1 rounded bg-white/6">Subject</div>
                <div className="px-1.5 py-1 rounded bg-white/6">BG</div>
              </div>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-black/75">
            A first-time user is never scared off, and a designer never feels limited—configured in
            a 4-step welcome setup on first launch.
          </p>
        </div>
      );

    case 3:
      return (
        <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-9 text-[#16281E]">
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#16281E]/60">
              <span>03 · DOCUMENT STUDIO</span>
              <span>COMPACT EXPORTS</span>
            </div>
            <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold tracking-tight">
              Photos to Multi-Page PDF
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#16281E]/75 leading-relaxed">
              Pick many photos and assemble one sharp, compact PDF tailored for portal upload limits.
            </p>
          </div>

          <div className="my-3 space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-white border border-black/10 p-3">
                <div className="font-mono-tech text-[10px] text-black/55">PAGE SIZES</div>
                <div className="mt-1 text-xs font-semibold">
                  A4 · Letter · Legal · Original Photo
                </div>
              </div>
              <div className="rounded-xl bg-white border border-black/10 p-3">
                <div className="font-mono-tech text-[10px] text-black/55">CONTROLS</div>
                <div className="mt-1 text-xs font-semibold">
                  Orientation · Margins · Fit/Fill · Rotate
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#16281E] text-[#F4F7F3] p-4 space-y-2">
              <div className="text-xs font-semibold text-emerald-300">
                Two-Way Project Integration
              </div>
              <p className="text-xs leading-relaxed text-white/85">
                Any EvoPix layered project can be exported directly as a PDF—and any PDF page can be
                imported straight back onto the canvas as an editable layer.
              </p>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#16281E]/75">
            Built for marksheets, certificates, assignments, bills, receipts, and photo booklets.
            Pinned on both Classic and Pro home screens.
          </p>
        </div>
      );

    case 4:
      return (
        <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-9 text-[#F4F2EC]">
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-white/55">
              <span>04 · DESIGN ASSISTANT</span>
              <span>ENGLISH &amp; HINGLISH · VOICE</span>
            </div>
            <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              An Offline Design Teacher
            </h2>
            <p className="mt-1 text-xs text-white/70">
              Chat &amp; voice assistant that edits for you, scores layout harmony, and writes AI
              prompts from your photo. Try a command:
            </p>
          </div>

          <div className="my-2 space-y-2.5">
            <div className="flex flex-wrap gap-1.5">
              {ASSISTANT_COMMANDS.map((cmd, idx) => {
                const active = idx === state.selectedAssistantIdx;
                return (
                  <button
                    key={cmd.prompt}
                    type="button"
                    onPointerDown={stopDrag}
                    onClick={() => state.setSelectedAssistantIdx(idx)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-white text-[#141518] font-semibold'
                        : 'bg-white/8 text-white/80 border border-white/12 hover:bg-white/15'
                    }`}
                  >
                    {cmd.prompt}
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-white/8 border border-white/14 p-3.5 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#F59E0B]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Assistant Reply
                </span>
                <span className="font-mono-tech text-[10px] text-emerald-300">
                  {activeAssistant.score}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-white/90">{activeAssistant.reply}</p>
            </div>

            <div className="rounded-xl bg-white/5 border border-white/10 p-3 text-[11px] text-white/75 leading-relaxed">
              <span className="font-semibold text-white">Generate Prompt &amp; Colour Talk:</span>{' '}
              Analyzes any photo locally (optional ~250 MB caption model) to write subject, lens,
              lighting &amp; negative prompts—nothing uploaded.
            </div>
          </div>

          <div className="text-[11px] font-mono-tech text-white/50">
            Also scores Balance · Empty Space · Hierarchy · Readability
          </div>
        </div>
      );

    case 5:
      return (
        <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-9 text-[#231C12]">
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#231C12]/60">
              <span>05 · SOCIAL &amp; BRAND</span>
              <span>TEMPLATES &amp; GENERATORS</span>
            </div>
            <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold tracking-tight">
              Carousels, QR &amp; Golden Ratio
            </h2>
          </div>

          <div className="my-2 grid grid-cols-1 gap-2.5 text-xs">
            <div className="rounded-xl bg-white/80 border border-black/10 p-3">
              <div className="font-semibold">Templates &amp; Smart Collages</div>
              <p className="mt-1 text-black/75 leading-relaxed">
                Editable templates in Social, Poster, Cards, Photo &amp; Brand. Collages in
                Trending, Soft, Editorial &amp; Minimal with rectangle, circle, arch &amp; heart
                slots—each photo on its own layer.
              </p>
            </div>

            <div className="rounded-xl bg-white/80 border border-black/10 p-3">
              <div className="font-semibold">Instagram Carousel Splitter</div>
              <p className="mt-1 text-black/75 leading-relaxed">
                Split one wide picture into seamless slides, turn on slide guides, or start from
                carousel templates saved in exact gallery order.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-white/80 border border-black/10 p-3">
                <div className="font-semibold">QR &amp; Barcodes</div>
                <p className="mt-1 text-[11px] text-black/75 leading-relaxed">
                  10 dot shapes, gradients, center logo, “SCAN ME” frames &amp; scannable embossed
                  photos.
                </p>
              </div>
              <div className="rounded-xl bg-white/80 border border-black/10 p-3">
                <div className="font-semibold">Logo Maker</div>
                <p className="mt-1 text-[11px] text-black/75 leading-relaxed">
                  Build marks from Fibonacci-sized circles with snapping to the golden-ratio grid.
                </p>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-[#231C12]/65">
            Built for shop posters, business cards, menus, and creator feeds.
          </div>
        </div>
      );

    case 6:
      return (
        <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-9 text-[#141B29]">
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#141B29]/60">
              <span>06 · FOR EVERYONE</span>
              <span>8 LANGUAGES · CUSTOM LOOKS</span>
            </div>
            <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold tracking-tight">
              Offline Translation &amp; Themes
            </h2>
          </div>

          <div className="my-2 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {OFFLINE_LANGUAGES.map((lang) => {
                const active = lang.code === activeLang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onPointerDown={stopDrag}
                    onClick={() => state.setSelectedLangCode(lang.code)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#141B29] text-white'
                        : 'bg-white text-[#141B29] border border-black/10 hover:bg-white/90'
                    }`}
                  >
                    {lang.name}
                  </button>
                );
              })}
            </div>

            {/* Live localized look preview */}
            <div
              className={`rounded-xl p-4 border transition-colors ${
                state.selectedThemeLook === 'light'
                  ? 'bg-white text-[#141B29] border-black/12'
                  : state.selectedThemeLook === 'black'
                    ? 'bg-black text-white border-white/15'
                    : 'bg-[#1B2230] text-white border-white/12'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono-tech opacity-60">
                <span>PREVIEW · {activeLang.name.toUpperCase()}</span>
                <span>UI SCALE 70–160%</span>
              </div>
              <div className="mt-2 font-editorial text-lg font-semibold leading-snug">
                {activeLang.sampleHeading}
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="inline-block px-3 py-1 rounded-lg bg-[#2563EB] text-white text-xs font-medium">
                  {activeLang.sampleAction}
                </span>
                <div className="flex items-center gap-1">
                  {(['dark', 'black', 'light'] as const).map((look) => (
                    <button
                      key={look}
                      type="button"
                      onPointerDown={stopDrag}
                      onClick={() => state.setSelectedThemeLook(look)}
                      className={`px-2 py-1 rounded text-[10px] font-mono-tech uppercase cursor-pointer ${
                        state.selectedThemeLook === look
                          ? 'bg-amber-400 text-black font-semibold'
                          : 'bg-black/15 opacity-75 hover:opacity-100'
                      }`}
                    >
                      {look}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#141B29]/75">
            Includes dark, pure black &amp; light themes, custom accent colour, frosted-glass nav
            bar, portrait/landscape support, and a built-in offline guide.
          </p>
        </div>
      );

    case 7:
    default:
      return (
        <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-9 text-[#1B1917]">
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-black/55">
              <span>07 · WHAT MAKES IT SPECIAL</span>
              <span>EVOPIX.IN</span>
            </div>
            <h2 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-semibold tracking-tight">
              9 Reasons EvoPix Stands Out
            </h2>
          </div>

          <ol className="my-2 space-y-1.5 text-[11px] leading-snug text-black/80">
            {NINE_REASONS.map((reason, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="font-mono-tech text-[10px] font-semibold text-[#DC2626] mt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <span>{reason}</span>
              </li>
            ))}
          </ol>

          <div className="pt-3 border-t border-black/12 flex flex-wrap items-center justify-between gap-2">
            <a
              href="https://evopix.in"
              target="_blank"
              rel="noopener noreferrer"
              onPointerDown={stopDrag}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1B1917] text-[#FAF7F0] text-xs font-semibold hover:bg-black transition-colors whitespace-nowrap"
            >
              <span>Explore evopix.in</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onPointerDown={stopDrag}
                onClick={onOpenShare}
                className="px-3 py-2 rounded-xl border border-black/15 text-xs font-medium hover:bg-black/5 transition-colors cursor-pointer whitespace-nowrap"
              >
                Share Book
              </button>
              <button
                type="button"
                onPointerDown={stopDrag}
                onClick={() => onJumpToSpread(1)}
                className="px-3 py-2 rounded-xl text-xs font-medium text-black/70 hover:text-black cursor-pointer whitespace-nowrap"
              >
                Restart
              </button>
            </div>
          </div>
        </div>
      );
  }
};
