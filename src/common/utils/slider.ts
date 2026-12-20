export function sliderConfig(min: number, max: number, step: number) {
  const low = Number.isFinite(min) ? min : 0,
    high = Number.isFinite(max) ? Math.max(low, max) : Math.max(low, 100);
  return {
    min: low,
    max: high,
    step: Number.isFinite(step) && step > 0 ? step : 1,
  };
}
export function sliderSnap(
  value: number,
  min: number,
  max: number,
  step: number,
) {
  if (!Number.isFinite(value)) return min;
  return Math.max(
    min,
    Math.min(
      max,
      Number((Math.round((value - min) / step) * step + min).toFixed(10)),
    ),
  );
}
export function sliderVisual(
  value: unknown,
  min: number,
  max: number,
  step: number,
  range: boolean,
) {
  const cfg = sliderConfig(min, max, step),
    snap = (v: unknown) => sliderSnap(Number(v), cfg.min, cfg.max, cfg.step);
  let a = snap(range && Array.isArray(value) ? value[0] : value),
    b = range
      ? snap(Array.isArray(value) ? (value[1] ?? cfg.max) : cfg.max)
      : a;
  if (range && a > b) [a, b] = [b, a];
  const span = cfg.max - cfg.min,
    p1 = span > 0 ? ((a - cfg.min) / span) * 100 : 0,
    p2 = span > 0 ? ((b - cfg.min) / span) * 100 : 0;
  return {
    v1: a,
    v2: b,
    p1,
    p2,
    barLeft: range ? p1 : 0,
    barWidth: range ? p2 - p1 : p1,
    safeMin: cfg.min,
    safeMax: cfg.max,
    safeStep: cfg.step,
  };
}
