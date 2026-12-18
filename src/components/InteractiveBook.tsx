import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BOOK_SPREADS } from '../data/bookSpreads';
import {
  calculateDragProgress,
  canFlipInDirection,
  FlipDirection,
  getMidTurnShadowOpacity,
  progressToRotateY,
  shouldCommitFlip,
} from '../utils/bookPhysics';
import { InteractivePageState, LeftPageContent } from './pages/LeftPageContent';
import { RightPageContent } from './pages/RightPageContent';
import { PullOutIndexCard } from './PullOutIndexCard';

interface FlipSession {
  direction: FlipDirection;
  fromSpread: number;
  toSpread: number;
  progress: number;
  isDragging: boolean;
}

interface InteractiveBookProps {
  currentSpread: number;
  onSpreadChange: (index: number) => void;
  onOpenShare: () => void;
}

export const InteractiveBook: React.FC<InteractiveBookProps> = ({
  currentSpread,
  onSpreadChange,
  onOpenShare,
}) => {
  // Interactive in-book state shared across spreads
  const [selectedClassicTile, setSelectedClassicTile] = useState('passport');
  const [selectedPassportId, setSelectedPassportId] = useState('india-pp');
  const [selectedPassportBg, setSelectedPassportBg] = useState('white');
  const [selectedAiEngineId, setSelectedAiEngineId] = useState('ai-image');
  const [selectedAssistantIdx, setSelectedAssistantIdx] = useState(0);
  const [selectedToolkitTab, setSelectedToolkitTab] = useState('layers');
  const [selectedLangCode, setSelectedLangCode] = useState('EN');
  const [selectedThemeLook, setSelectedThemeLook] = useState<'dark' | 'black' | 'light'>('dark');

  // Mobile single-page side ('left' | 'right') within currentSpread
  const [mobileSide, setMobileSide] = useState<'left' | 'right'>('left');
  const [isMobile, setIsMobile] = useState(false);

  // Desktop 3D flip session state
  const [flip, setFlip] = useState<FlipSession | null>(null);
  const flipRef = useRef<FlipSession | null>(null);
  flipRef.current = flip;

  const animFrameRef = useRef<number | null>(null);
  const bookContainerRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{
    x: number;
    y: number;
    lastX: number;
    lastTime: number;
    velocityX: number;
    direction: FlipDirection;
    active: boolean;
  } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const cancelAnimation = useCallback(() => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
  }, []);

  useEffect(() => () => cancelAnimation(), [cancelAnimation]);

  const animateFlipTo = useCallback(
    (
      session: FlipSession,
      targetProgress: 0 | 1,
      durationMs: number = 460
    ) => {
      cancelAnimation();

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced) {
        if (targetProgress === 1) {
          onSpreadChange(session.toSpread);
        }
        setFlip(null);
        return;
      }

      const startProgress = session.progress;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / durationMs);
        // Smooth cubic ease-out for physical paper settling
        const eased = 1 - Math.pow(1 - t, 3);
        const nextProgress = startProgress + (targetProgress - startProgress) * eased;

        if (t < 1) {
          setFlip({
            ...session,
            isDragging: false,
            progress: nextProgress,
          });
          animFrameRef.current = requestAnimationFrame(tick);
        } else {
          if (targetProgress === 1) {
            onSpreadChange(session.toSpread);
          }
          setFlip(null);
          animFrameRef.current = null;
        }
      };

      animFrameRef.current = requestAnimationFrame(tick);
    },
    [cancelAnimation, onSpreadChange]
  );

  const flipToSpread = useCallback(
    (targetIndex: number) => {
      if (targetIndex === currentSpread) return;
      if (targetIndex < 0 || targetIndex >= BOOK_SPREADS.length) return;

      if (isMobile) {
        onSpreadChange(targetIndex);
        setMobileSide('left');
        return;
      }

      const direction: FlipDirection = targetIndex > currentSpread ? 'next' : 'prev';
      const startSession: FlipSession = {
        direction,
        fromSpread: currentSpread,
        toSpread: targetIndex,
        progress: flipRef.current?.progress ?? 0.02,
        isDragging: false,
      };
      setFlip(startSession);
      animateFlipTo(startSession, 1, 480);
    },
    [animateFlipTo, currentSpread, isMobile, onSpreadChange]
  );

  const handleStepNext = useCallback(() => {
    if (isMobile) {
      if (mobileSide === 'left') {
        setMobileSide('right');
      } else if (currentSpread < BOOK_SPREADS.length - 1) {
        onSpreadChange(currentSpread + 1);
        setMobileSide('left');
      }
      return;
    }
    if (canFlipInDirection(currentSpread, 'next')) {
      flipToSpread(currentSpread + 1);
    }
  }, [currentSpread, flipToSpread, isMobile, mobileSide, onSpreadChange]);

  const handleStepPrev = useCallback(() => {
    if (isMobile) {
      if (mobileSide === 'right') {
        setMobileSide('left');
      } else if (currentSpread > 0) {
        onSpreadChange(currentSpread - 1);
        setMobileSide('right');
      }
      return;
    }
    if (canFlipInDirection(currentSpread, 'prev')) {
      flipToSpread(currentSpread - 1);
    }
  }, [currentSpread, flipToSpread, isMobile, mobileSide, onSpreadChange]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleStepNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleStepPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleStepNext, handleStepPrev]);

  // Pointer drag / swipe handlers on desktop & mobile book stage
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const container = bookContainerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const isRightHalf = relX >= rect.width / 2;
    const direction: FlipDirection = isRightHalf ? 'next' : 'prev';

    if (!isMobile && !canFlipInDirection(currentSpread, direction)) {
      return;
    }

    cancelAnimation();
    const now = performance.now();
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      lastX: e.clientX,
      lastTime: now,
      velocityX: 0,
      direction,
      active: false,
    };

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStartRef.current;
    const container = bookContainerRef.current;
    if (!drag || !container) return;

    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;

    // Require clear horizontal intent before engaging 3D leaf drag
    if (!drag.active) {
      if (Math.abs(dx) < 8) return;
      if (Math.abs(dy) > Math.abs(dx) * 1.35) {
        dragStartRef.current = null;
        return;
      }
      drag.active = true;
    }

    const now = performance.now();
    const dt = Math.max(1, now - drag.lastTime);
    drag.velocityX = (e.clientX - drag.lastX) / dt;
    drag.lastX = e.clientX;
    drag.lastTime = now;

    if (isMobile) return;

    // Determine direction dynamically if user started near center
    const direction: FlipDirection = dx < 0 ? 'next' : 'prev';
    if (!canFlipInDirection(currentSpread, direction)) {
      setFlip(null);
      return;
    }

    const rect = container.getBoundingClientRect();
    const progress = calculateDragProgress({
      deltaX: dx,
      containerWidth: rect.width,
      direction,
    });

    const targetSpread = direction === 'next' ? currentSpread + 1 : currentSpread - 1;
    setFlip({
      direction,
      fromSpread: currentSpread,
      toSpread: targetSpread,
      progress,
      isDragging: true,
    });
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStartRef.current;
    dragStartRef.current = null;
    if (!drag) return;

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }

    if (isMobile) {
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 42 || Math.abs(drag.velocityX) > 0.35) {
        if (dx < 0) handleStepNext();
        else handleStepPrev();
      }
      return;
    }

    const activeFlip = flipRef.current;
    if (!activeFlip || !drag.active) {
      setFlip(null);
      return;
    }

    const commit = shouldCommitFlip({
      progress: activeFlip.progress,
      velocityX: drag.velocityX,
      direction: activeFlip.direction,
    });

    animateFlipTo(activeFlip, commit ? 1 : 0, commit ? 360 : 280);
  };

  const pageState: InteractivePageState = {
    selectedClassicTile,
    setSelectedClassicTile,
    selectedPassportId,
    setSelectedPassportId,
    selectedPassportBg,
    setSelectedPassportBg,
    selectedAiEngineId,
    setSelectedAiEngineId,
    selectedAssistantIdx,
    setSelectedAssistantIdx,
    selectedToolkitTab,
    setSelectedToolkitTab,
    selectedLangCode,
    setSelectedLangCode,
    selectedThemeLook,
    setSelectedThemeLook,
  };

  const spread = BOOK_SPREADS[currentSpread] ?? BOOK_SPREADS[1];

  // Determine what sits underneath the turning leaf on desktop
  const staticLeftSpreadIndex =
    flip?.direction === 'prev' ? flip.toSpread : currentSpread;
  const staticRightSpreadIndex =
    flip?.direction === 'next' ? flip.toSpread : currentSpread;

  const staticLeftMeta = BOOK_SPREADS[staticLeftSpreadIndex] ?? spread;
  const staticRightMeta = BOOK_SPREADS[staticRightSpreadIndex] ?? spread;

  const canPrev = isMobile
    ? currentSpread > 0 || mobileSide === 'right'
    : canFlipInDirection(currentSpread, 'prev');
  const canNext = isMobile
    ? currentSpread < BOOK_SPREADS.length - 1 || mobileSide === 'left'
    : canFlipInDirection(currentSpread, 'next');

  const rotateAngle = flip ? progressToRotateY(flip.progress, flip.direction) : 0;
  const midShadowOpacity = flip ? getMidTurnShadowOpacity(flip.progress) : 0;

  return (
    <div className="relative z-10 w-full h-full flex items-center justify-center px-4 sm:px-14 lg:px-20 pt-14 pb-20 sm:py-16">
      {/* Left Floating Navigation Arrow: bottom-left on mobile, mid-left on desktop */}
      <button
        type="button"
        onClick={handleStepPrev}
        disabled={!canPrev}
        aria-label="Previous page"
        className={`fixed left-4 bottom-3 sm:left-6 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center backdrop-blur-md border transition-all cursor-pointer ${
          canPrev
            ? 'bg-black/50 border-white/25 text-white hover:bg-black/70 hover:scale-105 shadow-lg'
            : 'bg-black/20 border-white/10 text-white/30 cursor-not-allowed'
        }`}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Right Floating Navigation Arrow: bottom-right on mobile, mid-right on desktop */}
      <button
        type="button"
        onClick={handleStepNext}
        disabled={!canNext}
        aria-label="Next page"
        className={`fixed right-4 bottom-3 sm:right-6 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center backdrop-blur-md border transition-all cursor-pointer ${
          canNext
            ? 'bg-black/50 border-white/25 text-white hover:bg-black/70 hover:scale-105 shadow-lg'
            : 'bg-black/20 border-white/10 text-white/30 cursor-not-allowed'
        }`}
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Main Book + Pull-Out Index Card Assembly */}
      <div className="relative flex items-center justify-center w-full max-w-[1160px] h-full max-h-[630px]">
        {/* Peeking top studio slip ("Greetings from evopix.in") */}
        <div
          aria-hidden="true"
          className="hidden sm:flex items-center px-3.5 pt-1.5 pb-3 rounded-t-lg bg-[#EAE7DF] border border-black/15 shadow-md text-[11px] font-editorial text-black/85 absolute -top-7 left-[46%] -rotate-2 z-0 select-none"
        >
          Greetings from evopix.in
        </div>

        {/* Peeking bottom-left cream tab (matching reference) */}
        <div
          aria-hidden="true"
          className="hidden sm:block w-10 h-20 rounded-l-lg bg-[#EAE6DC] border border-black/12 shadow-md absolute bottom-10 -left-4 z-0"
        />

        {/* Desktop 2-Page Book Stage OR Mobile 1-Page Stage */}
        {isMobile ? (
          <div
            ref={bookContainerRef}
            data-testid="mobile-book-stage"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUpOrCancel}
            onPointerCancel={handlePointerUpOrCancel}
            className="relative w-full max-w-[390px] h-full max-h-[600px] touch-pan-y select-none"
          >
            {/* Cobalt cover edge */}
            <div
              aria-hidden="true"
              className="absolute -inset-1.5 rounded-[22px] bg-[#1D3E8A] shadow-[0_24px_50px_rgba(0,0,0,0.5)]"
            />
            <div
              className={`relative w-full h-full rounded-2xl overflow-y-auto page-scroll shadow-inner ${
                spread.theme.isDark ? 'paper-grain-dark' : 'paper-grain'
              }`}
              style={{
                backgroundColor:
                  mobileSide === 'left' ? spread.theme.leftBg : spread.theme.rightBg,
              }}
            >
              {mobileSide === 'left' ? (
                <LeftPageContent
                  spreadIndex={currentSpread}
                  state={pageState}
                  onJumpToSpread={flipToSpread}
                />
              ) : (
                <RightPageContent
                  spreadIndex={currentSpread}
                  state={pageState}
                  onJumpToSpread={flipToSpread}
                  onOpenShare={onOpenShare}
                />
              )}
            </div>
          </div>
        ) : (
          <div
            ref={bookContainerRef}
            data-testid="desktop-book-stage"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUpOrCancel}
            onPointerCancel={handlePointerUpOrCancel}
            className="book-stage relative flex-1 max-w-[960px] h-full min-h-[460px] z-10 cursor-grab active:cursor-grabbing select-none"
          >
            {/* Cobalt Blue Hardcover Binding Lip */}
            <div
              aria-hidden="true"
              className="absolute -inset-1.5 rounded-[22px] bg-[#1B3E94] shadow-[0_28px_65px_-12px_rgba(0,0,0,0.62),0_10px_24px_rgba(0,0,0,0.35)]"
            />

            {/* Static Left & Right Underlay Pages */}
            <div className="relative w-full h-full flex rounded-2xl overflow-hidden">
              {/* LEFT STATIC PAGE */}
              <div
                className={`relative w-1/2 h-full overflow-y-auto page-scroll ${
                  staticLeftMeta.theme.isDark ? 'paper-grain-dark' : 'paper-grain'
                }`}
                style={{ backgroundColor: staticLeftMeta.theme.leftBg }}
              >
                <LeftPageContent
                  spreadIndex={staticLeftSpreadIndex}
                  state={pageState}
                  onJumpToSpread={flipToSpread}
                />
                {/* Center gutter shadow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-16 gutter-shadow-left"
                />
                {/* Dynamic shadow cast when turning next page passes over left */}
                {flip?.direction === 'next' && flip.progress > 0.5 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-black"
                    style={{ opacity: midShadowOpacity * 0.5 }}
                  />
                )}
              </div>

              {/* RIGHT STATIC PAGE */}
              <div
                className={`relative w-1/2 h-full overflow-y-auto page-scroll ${
                  staticRightMeta.theme.isDark ? 'paper-grain-dark' : 'paper-grain'
                }`}
                style={{ backgroundColor: staticRightMeta.theme.rightBg }}
              >
                <RightPageContent
                  spreadIndex={staticRightSpreadIndex}
                  state={pageState}
                  onJumpToSpread={flipToSpread}
                  onOpenShare={onOpenShare}
                />
                {/* Center gutter shadow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-16 gutter-shadow-right"
                />
                {/* Dynamic shadow cast under lifting page */}
                {flip?.direction === 'next' && flip.progress <= 0.5 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-black"
                    style={{ opacity: midShadowOpacity * 0.65 }}
                  />
                )}
              </div>
            </div>

            {/* 3D Animated Turning Leaf */}
            {flip && (
              <div
                aria-hidden="true"
                className="book-leaf-3d pointer-events-none absolute top-0 bottom-0 w-1/2 z-30"
                style={{
                  left: flip.direction === 'next' ? '50%' : '0%',
                  transformOrigin:
                    flip.direction === 'next' ? 'left center' : 'right center',
                  transform: `rotateY(${rotateAngle}deg)`,
                }}
              >
                {/* Front of the turning leaf */}
                <div
                  className={`book-face absolute inset-0 overflow-hidden ${
                    flip.direction === 'next'
                      ? 'rounded-r-2xl'
                      : 'rounded-l-2xl'
                  } ${
                    BOOK_SPREADS[flip.fromSpread].theme.isDark
                      ? 'paper-grain-dark'
                      : 'paper-grain'
                  }`}
                  style={{
                    backgroundColor:
                      flip.direction === 'next'
                        ? BOOK_SPREADS[flip.fromSpread].theme.rightBg
                        : BOOK_SPREADS[flip.fromSpread].theme.leftBg,
                    boxShadow:
                      flip.direction === 'next'
                        ? '-8px 0 28px rgba(0,0,0,0.22)'
                        : '8px 0 28px rgba(0,0,0,0.22)',
                  }}
                >
                  {flip.direction === 'next' ? (
                    <RightPageContent
                      spreadIndex={flip.fromSpread}
                      state={pageState}
                      onJumpToSpread={flipToSpread}
                      onOpenShare={onOpenShare}
                    />
                  ) : (
                    <LeftPageContent
                      spreadIndex={flip.fromSpread}
                      state={pageState}
                      onJumpToSpread={flipToSpread}
                    />
                  )}
                  <div
                    className="absolute inset-0 bg-black pointer-events-none"
                    style={{ opacity: midShadowOpacity * 0.45 }}
                  />
                </div>

                {/* Back of the turning leaf (revealed past 90deg) */}
                <div
                  className={`book-face-back absolute inset-0 overflow-hidden ${
                    flip.direction === 'next'
                      ? 'rounded-l-2xl'
                      : 'rounded-r-2xl'
                  } ${
                    BOOK_SPREADS[flip.toSpread].theme.isDark
                      ? 'paper-grain-dark'
                      : 'paper-grain'
                  }`}
                  style={{
                    backgroundColor:
                      flip.direction === 'next'
                        ? BOOK_SPREADS[flip.toSpread].theme.leftBg
                        : BOOK_SPREADS[flip.toSpread].theme.rightBg,
                    boxShadow:
                      flip.direction === 'next'
                        ? '8px 0 28px rgba(0,0,0,0.22)'
                        : '-8px 0 28px rgba(0,0,0,0.22)',
                  }}
                >
                  {flip.direction === 'next' ? (
                    <LeftPageContent
                      spreadIndex={flip.toSpread}
                      state={pageState}
                      onJumpToSpread={flipToSpread}
                    />
                  ) : (
                    <RightPageContent
                      spreadIndex={flip.toSpread}
                      state={pageState}
                      onJumpToSpread={flipToSpread}
                      onOpenShare={onOpenShare}
                    />
                  )}
                  <div
                    className="absolute inset-0 bg-black pointer-events-none"
                    style={{ opacity: midShadowOpacity * 0.3 }}
                  />
                </div>
              </div>
            )}

            {/* Center Spine White Thread Stitches (matching reference) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-7 bottom-7 left-1/2 -translate-x-1/2 z-20 flex flex-col justify-between items-center"
            >
              {[0, 1, 2, 3, 4].map((stitch) => (
                <div key={stitch} className="flex flex-col items-center">
                  <span
                    className="w-[3px] h-5 rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.35)]"
                    style={{ backgroundColor: spread.theme.spineColor }}
                  />
                </div>
              ))}
            </div>

            {/* Subtle Clickable Page Corners for Instant Flip Discovery */}
            {canPrev && (
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={handleStepPrev}
                aria-label="Turn to previous spread"
                className="group absolute bottom-3 left-3 z-20 px-2.5 py-1.5 rounded-lg text-[10px] font-mono-tech opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-opacity bg-black/65 text-white cursor-pointer"
              >
                ← Prev
              </button>
            )}
            {canNext && (
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={handleStepNext}
                aria-label="Turn to next spread"
                className="group absolute bottom-3 right-3 z-20 px-2.5 py-1.5 rounded-lg text-[10px] font-mono-tech opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-opacity bg-black/65 text-white cursor-pointer"
              >
                Next →
              </button>
            )}
          </div>
        )}

        {/* Iconic Right Pull-Out Index Bookmark Card */}
        <PullOutIndexCard
          currentSpread={currentSpread}
          onSelectSpread={flipToSpread}
        />
      </div>
    </div>
  );
};
