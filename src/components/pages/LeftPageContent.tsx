import React from 'react';
import {
  AI_ENGINES,
  BOOK_SPREADS,
  CLASSIC_TILES,
  COMPARISON_ROWS,
  PASSPORT_BACKGROUNDS,
  PASSPORT_PRESETS,
} from '../../data/bookSpreads';

export interface InteractivePageState {
  selectedClassicTile: string;
  setSelectedClassicTile: (id: string) => void;
  selectedPassportId: string;
  setSelectedPassportId: (id: string) => void;
  selectedPassportBg: string;
  setSelectedPassportBg: (id: string) => void;
  selectedAiEngineId: string;
  setSelectedAiEngineId: (id: string) => void;
  selectedAssistantIdx: number;
  setSelectedAssistantIdx: (idx: number) => void;
  selectedToolkitTab: string;
  setSelectedToolkitTab: (tab: string) => void;
  selectedLangCode: string;
  setSelectedLangCode: (code: string) => void;
  selectedThemeLook: 'dark' | 'black' | 'light';
  setSelectedThemeLook: (look: 'dark' | 'black' | 'light') => void;
}

interface LeftPageContentProps {
  spreadIndex: number;
  state: InteractivePageState;
  onJumpToSpread: (index: number) => void;
}

const stopDrag = (e: React.PointerEvent) => {
  e.stopPropagation();
};

const TOOLKIT_GROUPS = [
  {
    id: 'layers',
    label: 'Layers & Selections',
    items: [
      'Layers: photo, text & shape layers, opacity, blend modes, lock, hide, merge, layer masks & smart objects.',
      'Selections: Box, Lasso, Curve lasso, Magic wand, Object wand & Snap—refined with Grow, Shrink, Smooth, Fill holes & Remove specks.',
    ],
  },
  {
    id: 'paint',
    label: 'Paint, Text & Colour',
    items: [
      'Painting: Brush with stylus pressure & Edge Aware, Eraser, Fill, Gradient presets, Clone, Heal & Picker.',
      'Text & Shapes: Built-in fonts + your own .ttf / .otf, outline, shadow, spacing, and 11 shapes.',
      'Colour: Adjust, Correct (curves, levels, colour wheels), Grade (built-in LUTs & .cube import) & HDR looks.',
    ],
  },
  {
    id: 'fx',
    label: 'Effects, 3D & Files',
    items: [
      'Effects & Blurs: Glass, RGB split, vignette, sharpen, pixelate; Gaussian, motion, zoom, spin & tilt-shift blur.',
      'Advanced: 3D Warp (perspective, bend, wave), Liquify (push, bloat, pinch, twirl), Shadow & reflection, Layer mask.',
      'Files: Open photos, RAW / DNG, Photoshop PSD (groups, masks, smart objects) & PDF. Export PNG, JPG, WebP, PDF, TIFF, PSD & .zip backup.',
    ],
  },
];

export const LeftPageContent: React.FC<LeftPageContentProps> = ({
  spreadIndex,
  state,
  onJumpToSpread,
}) => {
  const spread = BOOK_SPREADS[spreadIndex] ?? BOOK_SPREADS[1];

  const activeClassic =
    CLASSIC_TILES.find((t) => t.id === state.selectedClassicTile) ?? CLASSIC_TILES[0];

  const activePassport =
    PASSPORT_PRESETS.find((p) => p.id === state.selectedPassportId) ?? PASSPORT_PRESETS[0];
  const activeBg =
    PASSPORT_BACKGROUNDS.find((b) => b.id === state.selectedPassportBg) ??
    PASSPORT_BACKGROUNDS[0];

  const activeAi =
    AI_ENGINES.find((a) => a.id === state.selectedAiEngineId) ?? AI_ENGINES[0];

  const activeToolkit =
    TOOLKIT_GROUPS.find((g) => g.id === state.selectedToolkitTab) ?? TOOLKIT_GROUPS[0];

  switch (spreadIndex) {
    case 0:
      return (
        <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-10 text-[#F8FAFC]">
          <div className="flex items-center justify-between text-xs font-mono-tech text-white/65">
            <span>00 · COLOPHON</span>
            <span>ANDROID EDITION</span>
          </div>

          <div className="space-y-5 my-auto">
            <p className="font-editorial text-2xl sm:text-3xl leading-snug tracking-tight text-white/95">
              “Photoshop power, on your phone, without the internet.”
            </p>
            <div className="h-px w-16 bg-white/25" />
            <p className="text-sm leading-relaxed text-white/75 max-w-sm">
              Every tool in this manual runs directly on your Android device—from layered PSD
              editing and Indian passport print sheets to free on-phone AI models.
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-white/15 text-xs text-white/65">
            <span>evopix.in</span>
            <span>Made for India first, open to the world</span>
          </div>
        </div>
      );

    case 1:
      return (
        <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-10 text-[#1F1B18]">
          <div className="flex items-center gap-2.5 text-[11px] font-mono-tech tracking-wider text-[#1F1B18]/80">
            <span className="font-semibold">01</span>
            <span>EVOPIX IN ONE PARAGRAPH</span>
          </div>

          <div className="my-auto py-2">
            <div
              className="font-extrabold tracking-tighter text-[#1F1B18] select-none"
              style={{
                fontSize: 'clamp(132px, 18vw, 240px)',
                lineHeight: 0.82,
                transform: 'scaleX(0.84)',
                transformOrigin: 'left center',
              }}
            >
              0
            </div>
            <h1 className="mt-4 font-editorial text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-tight text-[#1F1B18]">
              cloud uploads.
            </h1>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#1F1B18]/85 max-w-md">
              EvoPix is a Photoshop-style photo editor and design studio for Android that works
              fully offline. Real layers, masks, selections, blend modes, and on-phone AI—with no
              sign-up.
            </p>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-black/15 text-xs text-[#1F1B18]/75">
            <span>Free AI · No account required</span>
            <button
              type="button"
              onPointerDown={stopDrag}
              onClick={() => onJumpToSpread(2)}
              className="font-semibold underline underline-offset-4 hover:text-black cursor-pointer whitespace-nowrap"
            >
              Explore Classic &amp; Pro →
            </button>
          </div>
        </div>
      );

    case 2:
      return (
        <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-9 text-[#1C1B18]">
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-black/60">
              <span>02 · CLASSIC LAYOUT</span>
              <span>FOR BEGINNERS</span>
            </div>
            <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold tracking-tight">
              “What would you like to do?”
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-black/70 leading-relaxed">
              Six clear buttons open straight into Easy mode with Photo, Add, Fix &amp; More tabs,
              5 sliders, and one-tap AI tools. Tap a tile to inspect:
            </p>
          </div>

          {/* Interactive 6-tile Classic launcher */}
          <div className="my-3 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {CLASSIC_TILES.map((tile) => {
              const selected = tile.id === activeClassic.id;
              return (
                <button
                  key={tile.id}
                  type="button"
                  onPointerDown={stopDrag}
                  onClick={() => state.setSelectedClassicTile(tile.id)}
                  className={`text-left rounded-xl p-3 transition-all cursor-pointer border ${
                    selected
                      ? 'bg-[#1C1B18] text-[#F7F3EA] border-[#1C1B18] shadow-md -translate-y-0.5'
                      : 'bg-white/80 text-[#1C1B18] border-black/10 hover:bg-white'
                  }`}
                >
                  <span
                    className="inline-block w-3 h-3 rounded-sm mb-2"
                    style={{ backgroundColor: tile.color }}
                    aria-hidden="true"
                  />
                  <div className="text-xs font-semibold leading-tight">{tile.title}</div>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-black/5 border border-black/10 p-3.5">
            <div className="text-xs font-semibold text-[#1C1B18]">{activeClassic.title}</div>
            <p className="mt-1 text-xs leading-relaxed text-black/75">{activeClassic.detail}</p>
          </div>
        </div>
      );

    case 3:
      return (
        <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-9 text-[#16281E]">
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#16281E]/60">
              <span>03 · SIGNATURE JOB</span>
              <span>300 DPI PRINT SHEETS</span>
            </div>
            <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold tracking-tight">
              Passport &amp; ID Photos
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#16281E]/75">
              Finds the face, removes background, frames head to official size &amp; builds ready
              print sheets.
            </p>
          </div>

          {/* Interactive Size & Print Sheet Preview */}
          <div className="my-2 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {PASSPORT_PRESETS.map((preset) => {
                const active = preset.id === activePassport.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onPointerDown={stopDrag}
                    onClick={() => state.setSelectedPassportId(preset.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#16281E] text-white'
                        : 'bg-white/75 text-[#16281E] border border-black/10 hover:bg-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-[96px_1fr] gap-3.5 items-center rounded-xl bg-white/85 border border-black/10 p-3.5">
              {/* Live Head Framing Preview */}
              <div
                className="relative w-24 h-28 rounded-lg border border-black/15 flex items-end justify-center overflow-hidden shadow-inner"
                style={{ background: activeBg.swatch }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-2 top-2 bottom-3 border border-dashed border-black/25 pointer-events-none"
                />
                {/* Minimal geometric silhouette */}
                <svg viewBox="0 0 80 96" className="w-16 h-20 text-[#1E293B]" aria-hidden="true">
                  <circle cx="40" cy="34" r="16" fill="currentColor" opacity="0.88" />
                  <path
                    d="M12 94 C12 66 24 56 40 56 C56 56 68 66 68 94 Z"
                    fill="currentColor"
                    opacity="0.88"
                  />
                </svg>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="font-semibold text-sm">{activePassport.label}</div>
                <div className="font-mono-tech text-[11px] text-black/70">
                  Size: {activePassport.dimensions} · Head: {activePassport.headRatio}
                </div>
                <div className="font-mono-tech text-[11px] text-[#1F6B45] font-semibold">
                  6×4 in: {activePassport.copies6x4} copies · A4: {activePassport.copiesA4} copies
                </div>
                <div className="pt-1 flex items-center gap-1.5">
                  <span className="text-[11px] text-black/60 mr-1">Backdrop:</span>
                  {PASSPORT_BACKGROUNDS.map((bg) => (
                    <button
                      key={bg.id}
                      type="button"
                      onPointerDown={stopDrag}
                      onClick={() => state.setSelectedPassportBg(bg.id)}
                      aria-label={`Select ${bg.label} passport background`}
                      title={bg.label}
                      className={`w-4 h-4 rounded-full border cursor-pointer transition-transform ${
                        bg.id === activeBg.id
                          ? 'ring-2 ring-[#16281E] ring-offset-1 scale-110'
                          : 'border-black/25'
                      }`}
                      style={{ background: bg.swatch }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className="text-[11px] leading-relaxed text-[#16281E]/70">
            Supports India passport, OCI, US, UK, Schengen, Canada, Saudi/Gulf, Australia, Japan,
            PAN, Aadhaar, driving licence &amp; stamp size.
          </p>
        </div>
      );

    case 4:
      return (
        <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-9 text-[#F4F2EC]">
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-white/55">
              <span>04 · ON-PHONE AI</span>
              <span>NO CREDITS · NO CLOUD</span>
            </div>
            <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Free On-Device AI Engines
            </h2>
          </div>

          <div className="my-2 space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {AI_ENGINES.map((engine) => {
                const active = engine.id === activeAi.id;
                return (
                  <button
                    key={engine.id}
                    type="button"
                    onPointerDown={stopDrag}
                    onClick={() => state.setSelectedAiEngineId(engine.id)}
                    className={`px-2.5 py-2 rounded-lg text-left text-[11px] font-medium transition-colors cursor-pointer border ${
                      active
                        ? 'bg-[#F59E0B] text-[#141518] border-[#F59E0B] font-semibold'
                        : 'bg-white/6 text-white/80 border-white/12 hover:bg-white/12'
                    }`}
                  >
                    <div className="truncate">{engine.name}</div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-white/7 border border-white/12 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-editorial text-lg font-semibold text-white">
                  {activeAi.name}
                </span>
                <span className="font-mono-tech text-[10px] text-[#F59E0B]">
                  {activeAi.badge}
                </span>
              </div>
              <div className="font-mono-tech text-[11px] text-white/60">{activeAi.engine}</div>
              <p className="text-xs leading-relaxed text-white/85">{activeAi.summary}</p>
              <div className="pt-2 border-t border-white/10 text-[11px] text-white/65">
                <span className="font-semibold text-white/85">Best for: </span>
                {activeAi.uses}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono-tech text-white/50">
            <span>Auto Enhance &amp; 2×/3×/4× Offline Upscale</span>
            <span>epiCRealism · LaMa · IS-Net</span>
          </div>
        </div>
      );

    case 5:
      return (
        <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-9 text-[#231C12]">
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#231C12]/60">
              <span>05 · CREATE &amp; DESIGN</span>
              <span>PRESENTATIONS &amp; POSTERS</span>
            </div>
            <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold tracking-tight">
              PPT Maker &amp; Ready Posters
            </h2>
          </div>

          <div className="my-2 space-y-3 text-xs leading-relaxed">
            <div className="rounded-xl bg-white/75 border border-black/10 p-3.5">
              <div className="flex items-center justify-between font-semibold text-sm">
                <span>PowerPoint Maker (.pptx)</span>
                <span className="font-mono-tech text-[11px] text-[#B45309]">
                  10 Themes · 9 Layouts
                </span>
              </div>
              <p className="mt-1 text-black/75">
                Build presentations on your phone with 8 starter decks, a slide editor &amp;
                full-screen slideshow. Open existing <span className="font-mono-tech">.pptx</span>{' '}
                files and export real PowerPoint, PDF, or PNGs.
              </p>
            </div>

            <div className="rounded-xl bg-white/75 border border-black/10 p-3.5 space-y-2">
              <div className="flex items-center justify-between font-semibold text-sm">
                <span>100+ Ready Posters &amp; India Makers</span>
                <span className="font-mono-tech text-[11px] text-[#B45309]">1-Tap Photo+Name</span>
              </div>
              <ul className="space-y-1.5 text-black/80">
                <li>
                  <span className="font-semibold">Birthday wish – leader:</span> Big central
                  portrait with wishers in round auto-cutout badges, in English, Marathi or Hindi.
                </li>
                <li>
                  <span className="font-semibold">Good morning status:</span> Sky, sun &amp; hills
                  designs ready for WhatsApp status.
                </li>
                <li>
                  <span className="font-semibold">Car sale posts:</span> Instagram 4:5 dealer cards
                  (cream &amp; frosted glass) with cut-out car &amp; specs.
                </li>
              </ul>
            </div>
          </div>

          <div className="text-[11px] text-[#231C12]/70">
            Plus birthdays, anniversaries, weddings, Indian festivals &amp; business promotions.
          </div>
        </div>
      );

    case 6:
      return (
        <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-9 text-[#141B29]">
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#141B29]/60">
              <span>06 · PRO ENGINE</span>
              <span>FULL EDITING TOOLKIT</span>
            </div>
            <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold tracking-tight">
              Desktop-Class Layer Control
            </h2>
          </div>

          <div className="my-2 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {TOOLKIT_GROUPS.map((group) => {
                const active = group.id === activeToolkit.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onPointerDown={stopDrag}
                    onClick={() => state.setSelectedToolkitTab(group.id)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#1D4ED8] text-white'
                        : 'bg-white text-[#141B29] border border-black/10 hover:bg-white/90'
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-white border border-black/10 p-4 space-y-2.5">
              {activeToolkit.items.map((item, idx) => (
                <p
                  key={idx}
                  className="text-xs leading-relaxed text-[#141B29]/80 pb-2 last:pb-0 border-b last:border-b-0 border-black/8"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#141B29]/65">
            <span>RAW / DNG · Layered PSD · PDF · .zip Backup</span>
            <span>Autosave</span>
          </div>
        </div>
      );

    case 7:
    default:
      return (
        <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-9 text-[#1B1917]">
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-black/55">
              <span>07 · SIDE BY SIDE</span>
              <span>HOW EVOPIX COMPARES</span>
            </div>
            <h2 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-semibold tracking-tight">
              Built Different From Cloud Apps
            </h2>
          </div>

          <div className="my-2 overflow-hidden rounded-xl border border-black/12 bg-white/85">
            <table className="w-full text-left border-collapse text-[11px]">
              <thead>
                <tr className="border-b border-black/12 bg-black/4 text-black/65 font-mono-tech">
                  <th className="py-1.5 px-2.5 font-medium">Need</th>
                  <th className="py-1.5 px-2.5 font-medium">Typical Apps</th>
                  <th className="py-1.5 px-2.5 font-semibold text-[#1B1917]">EvoPix</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.slice(0, 7).map((row) => (
                  <tr key={row.need} className="border-b last:border-b-0 border-black/8">
                    <td className="py-1.5 px-2.5 font-semibold text-black/85 whitespace-nowrap">
                      {row.need}
                    </td>
                    <td className="py-1.5 px-2.5 text-black/55">{row.others}</td>
                    <td className="py-1.5 px-2.5 font-medium text-[#166534]">{row.evopix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between text-[11px] text-black/60">
            <span>Plus Classic/Pro switching &amp; full offline operation</span>
            <span className="font-mono-tech">{spread.code} / 07</span>
          </div>
        </div>
      );
  }
};
