export const POPOVER_PLACEMENTS = [
  "top",
  "top-start",
  "top-end",
  "bottom",
  "bottom-start",
  "bottom-end",
  "left",
  "left-start",
  "left-end",
  "right",
  "right-start",
  "right-end",
] as const;
export type MPopoverPlacement = (typeof POPOVER_PLACEMENTS)[number];
export function popoverPosition(
  placement: string,
  anchor: { width: number; height: number },
  bubble: { width: number; height: number },
  gap = 9,
) {
  const safe = (POPOVER_PLACEMENTS as readonly string[]).includes(placement)
    ? placement
    : "top";
  const [side, align] = safe.split("-");
  const vertical = side === "top" || side === "bottom";
  const cross = (a: number, b: number) =>
    align === "start" ? 0 : align === "end" ? a - b : (a - b) / 2;
  return {
    left: vertical
      ? cross(anchor.width, bubble.width)
      : side === "left"
        ? -bubble.width - gap
        : anchor.width + gap,
    top: vertical
      ? side === "top"
        ? -bubble.height - gap
        : anchor.height + gap
      : cross(anchor.height, bubble.height),
    placement: safe,
  };
}
