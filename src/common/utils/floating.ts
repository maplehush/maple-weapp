/** All gesture dimensions use CSS px, including safe areas and anchors. */
export function finite(value: unknown, fallback: number, min = 0): number {
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(min, n) : fallback;
}
export function clampFloat(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
export function panelAnchors(raw: unknown): number[] {
  const list = Array.isArray(raw)
    ? raw
        .filter((n) => typeof n === "number" && Number.isFinite(n) && n > 0)
        .map((n) => Math.max(48, n))
    : [];
  return [...new Set(list.length ? list : [100, 360, 600])].sort(
    (a, b) => a - b,
  );
}
export function nearestPanelAnchor(anchors: number[], height: number): number {
  return anchors.reduce(
    (best, value) =>
      Math.abs(value - height) < Math.abs(best - height) ? value : best,
    anchors[0],
  );
}
