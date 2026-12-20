/** Both native and H5 use one transform update, without JS animation timers. */
export function clampPercent(value: number): number {
  return Number.isFinite(value)
    ? Math.max(0, Math.min(100, Math.round(value)))
    : 0;
}
export function circleProgress(nextValue: number, previousValue: number) {
  const next = clampPercent(nextValue);
  const prev = clampPercent(previousValue);
  const duration = 300;
  const delta = Math.abs(next - prev);
  let rightTransition = `transform ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`;
  let leftTransition = rightTransition;
  if (delta > 0 && prev < 50 && next > 50) {
    const rightDuration = Math.max(
      1,
      Math.min(duration - 1, Math.round(((50 - prev) / delta) * duration)),
    );
    rightTransition = `transform ${rightDuration}ms ease-in 0ms`;
    leftTransition = `transform ${duration - rightDuration}ms ease-out ${rightDuration}ms`;
  } else if (delta > 0 && prev > 50 && next < 50) {
    const leftDuration = Math.max(
      1,
      Math.min(duration - 1, Math.round(((prev - 50) / delta) * duration)),
    );
    leftTransition = `transform ${leftDuration}ms ease-in 0ms`;
    rightTransition = `transform ${duration - leftDuration}ms ease-out ${leftDuration}ms`;
  }
  return {
    clamped: next,
    rightDeg: -180 + Math.min(next, 50) * 3.6,
    leftDeg: -180 + Math.max(0, next - 50) * 3.6,
    rightTransition,
    leftTransition,
  };
}
