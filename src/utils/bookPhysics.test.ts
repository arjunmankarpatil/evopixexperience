import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDragProgress,
  canFlipInDirection,
  clampSpreadIndex,
  formatSpreadNumber,
  getMidTurnShadowOpacity,
  parseInitialSpreadFromUrl,
  progressToRotateY,
  shouldCommitFlip,
} from './bookPhysics';

test('clampSpreadIndex bounds index within valid spread range', () => {
  assert.equal(clampSpreadIndex(-3, 8), 0);
  assert.equal(clampSpreadIndex(0, 8), 0);
  assert.equal(clampSpreadIndex(4, 8), 4);
  assert.equal(clampSpreadIndex(12, 8), 7);
});

test('canFlipInDirection respects start and end boundaries', () => {
  assert.equal(canFlipInDirection(0, 'prev', 8), false);
  assert.equal(canFlipInDirection(0, 'next', 8), true);
  assert.equal(canFlipInDirection(7, 'next', 8), false);
  assert.equal(canFlipInDirection(7, 'prev', 8), true);
});

test('calculateDragProgress maps directional swipe distance cleanly', () => {
  assert.equal(
    calculateDragProgress({ deltaX: -240, containerWidth: 1000, direction: 'next' }),
    0.5
  );
  assert.equal(
    calculateDragProgress({ deltaX: 120, containerWidth: 1000, direction: 'next' }),
    0
  );
  assert.equal(
    calculateDragProgress({ deltaX: 240, containerWidth: 1000, direction: 'prev' }),
    0.5
  );
  assert.equal(
    calculateDragProgress({ deltaX: -800, containerWidth: 1000, direction: 'next' }),
    1
  );
});

test('progressToRotateY produces opposing 3D page angles', () => {
  assert.equal(progressToRotateY(0, 'next'), 0);
  assert.equal(progressToRotateY(0.5, 'next'), -90);
  assert.equal(progressToRotateY(1, 'next'), -180);
  assert.equal(progressToRotateY(0.5, 'prev'), 90);
  assert.equal(progressToRotateY(1, 'prev'), 180);
});

test('shouldCommitFlip honors threshold and directional flick velocity', () => {
  assert.equal(shouldCommitFlip({ progress: 0.3, velocityX: 0, direction: 'next' }), true);
  assert.equal(shouldCommitFlip({ progress: 0.2, velocityX: 0, direction: 'next' }), false);
  assert.equal(shouldCommitFlip({ progress: 0.1, velocityX: -0.6, direction: 'next' }), true);
  assert.equal(shouldCommitFlip({ progress: 0.4, velocityX: 0.6, direction: 'next' }), false);
  assert.equal(shouldCommitFlip({ progress: 0.1, velocityX: 0.6, direction: 'prev' }), true);
});

test('getMidTurnShadowOpacity peaks mid-turn and settles to 0 at edges', () => {
  assert.equal(getMidTurnShadowOpacity(0), 0);
  assert.equal(getMidTurnShadowOpacity(1), 0);
  assert.equal(getMidTurnShadowOpacity(0.5), 0.42);
});

test('formatSpreadNumber zero-pads single digits', () => {
  assert.equal(formatSpreadNumber(0), '00');
  assert.equal(formatSpreadNumber(2), '02');
});

test('parseInitialSpreadFromUrl parses ?page= and ?autostart=1 safely', () => {
  assert.equal(parseInitialSpreadFromUrl('?page=4', 8), 4);
  assert.equal(parseInitialSpreadFromUrl('?page=99', 8), 7);
  assert.equal(parseInitialSpreadFromUrl('?autostart=1', 8), 1);
  assert.equal(parseInitialSpreadFromUrl('', 8), 1);
});
