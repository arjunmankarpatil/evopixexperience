export type FlipDirection = 'next' | 'prev';

export interface DragCalculationInput {
  deltaX: number;
  containerWidth: number;
  direction: FlipDirection;
}

export interface FlipDecisionInput {
  progress: number; // 0 to 1
  velocityX: number; // px per ms (negative = swiping left)
  direction: FlipDirection;
}

export const TOTAL_SPREADS = 8; // 0 (Cover) through 7 (Compare & Get)
export const INITIAL_SPREAD_INDEX = 1; // Opens directly onto Spread 01 like the reference

export function clampSpreadIndex(index: number, total: number = TOTAL_SPREADS): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(total - 1, Math.round(index)));
}

export function canFlipInDirection(
  currentIndex: number,
  direction: FlipDirection,
  total: number = TOTAL_SPREADS
): boolean {
  if (direction === 'next') {
    return currentIndex < total - 1;
  }
  return currentIndex > 0;
}

/**
 * Converts horizontal drag distance into normalized flip progress [0, 1].
 * Dragging left increases progress for 'next'; dragging right increases progress for 'prev'.
 */
export function calculateDragProgress({
  deltaX,
  containerWidth,
  direction,
}: DragCalculationInput): number {
  const safeWidth = Math.max(containerWidth, 160);
  // A swipe across 48% of the book half-width completes a full page turn
  const fullTurnDistance = safeWidth * 0.48;
  const directionalDelta = direction === 'next' ? -deltaX : deltaX;
  if (directionalDelta <= 0) return 0;
  return Math.min(1, directionalDelta / fullTurnDistance);
}

/**
 * Maps flip progress [0, 1] and direction to CSS rotateY angle in degrees.
 * - 'next': right page lifts from 0deg and rotates to -180deg across the spine.
 * - 'prev': left page lifts from 0deg and rotates to +180deg across the spine.
 */
export function progressToRotateY(progress: number, direction: FlipDirection): number {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped === 0) return 0;
  return direction === 'next' ? -clamped * 180 : clamped * 180;
}

/**
 * Decides whether a released drag should commit to the target spread or spring back.
 */
export function shouldCommitFlip({
  progress,
  velocityX,
  direction,
}: FlipDecisionInput): boolean {
  const fastFlickThreshold = 0.35; // px/ms
  const isFlickTowardTarget =
    direction === 'next'
      ? velocityX < -fastFlickThreshold
      : velocityX > fastFlickThreshold;

  const isFlickBack =
    direction === 'next'
      ? velocityX > fastFlickThreshold
      : velocityX < -fastFlickThreshold;

  if (isFlickBack) return false;
  if (isFlickTowardTarget && progress > 0.05) return true;
  return progress >= 0.28;
}

/**
 * Computes dynamic shadow opacity [0..0.45] peaking mid-turn (progress = 0.5).
 */
export function getMidTurnShadowOpacity(progress: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  return Number((Math.sin(clamped * Math.PI) * 0.42).toFixed(3));
}

export function formatSpreadNumber(index: number): string {
  return String(clampSpreadIndex(index)).padStart(2, '0');
}

export function parseInitialSpreadFromUrl(
  search: string,
  total: number = TOTAL_SPREADS
): number {
  const params = new URLSearchParams(search);
  const pageParam = params.get('page');
  if (pageParam !== null) {
    const parsed = Number.parseInt(pageParam, 10);
    if (!Number.isNaN(parsed)) {
      return clampSpreadIndex(parsed, total);
    }
  }
  const autostart = params.get('autostart');
  if (autostart === '1') {
    return INITIAL_SPREAD_INDEX;
  }
  return INITIAL_SPREAD_INDEX;
}
