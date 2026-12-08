import { computeLoopFadeOpacity } from './ambient-video.directive';

describe('computeLoopFadeOpacity', () => {
  it('returns 1 in the middle of an 8s clip', () => {
    expect(computeLoopFadeOpacity(4, 8)).toBe(1);
    expect(computeLoopFadeOpacity(1.5, 8)).toBe(1);
  });

  it('fades smoothly to 0 at the end of the clip', () => {
    expect(computeLoopFadeOpacity(8, 8)).toBe(0);
    expect(computeLoopFadeOpacity(7.4, 8)).toBeCloseTo(0.5, 5);
  });

  it('fades smoothly from 0 back to 1 on loop restart', () => {
    expect(computeLoopFadeOpacity(0, 8)).toBe(0);
    expect(computeLoopFadeOpacity(0.125, 8)).toBeCloseTo(0.5, 5);
    expect(computeLoopFadeOpacity(0.25, 8)).toBe(1);
  });

  it('returns 1 safely when duration is unknown or shorter than the fade window', () => {
    expect(computeLoopFadeOpacity(0, Number.NaN)).toBe(1);
    expect(computeLoopFadeOpacity(0, 0)).toBe(1);
    expect(computeLoopFadeOpacity(0.5, 1)).toBe(1);
  });
});
