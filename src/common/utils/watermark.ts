export interface WatermarkInput {
  content: unknown;
  width: number;
  height: number;
  gapX: number;
  gapY: number;
  rotate: number;
  fontSize: number;
  fontColor: string;
}
function bounded(
  value: unknown,
  fallback: number,
  min: number,
  max: number,
): number {
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
}
export function watermarkOpacity(value: number): number {
  return bounded(value, 1, 0, 1);
}
export function watermarkConfig(input: WatermarkInput, ratio = 2) {
  const width = bounded(input.width, 120, 40, 1024),
    height = bounded(input.height, 64, 30, 1024);
  const tileW = width + bounded(input.gapX, 40, 0, 1024),
    tileH = height + bounded(input.gapY, 40, 0, 1024);
  const raw = Array.isArray(input.content) ? input.content : [input.content];
  const lines = raw
    .filter(
      (line) => line !== null && line !== undefined && String(line).length > 0,
    )
    .slice(0, 32)
    .map((line) => String(line).slice(0, 2048));
  return {
    width,
    height,
    tileW,
    tileH,
    dpr: Math.min(bounded(ratio, 2, 1, 2), 2048 / tileW, 2048 / tileH),
    rotate: bounded(input.rotate, -22, -360, 360),
    fontSize: bounded(input.fontSize, 14, 1, 256),
    fontColor: input.fontColor || "rgba(128, 128, 128, 0.2)",
    lines,
  };
}
export type WatermarkConfig = ReturnType<typeof watermarkConfig>;
export interface WatermarkTextContext {
  scale(x: number, y: number): void;
  clearRect(x: number, y: number, w: number, h: number): void;
  translate(x: number, y: number): void;
  rotate(angle: number): void;
  fillText(text: string, x: number, y: number, maxWidth?: number): void;
  font: string;
  fillStyle: unknown;
  textAlign: string;
  textBaseline: string;
}
export function prepareWatermark(
  ctx: WatermarkTextContext,
  cfg: WatermarkConfig,
): void {
  ctx.scale(cfg.dpr, cfg.dpr);
  ctx.clearRect(0, 0, cfg.tileW, cfg.tileH);
  ctx.translate(cfg.tileW / 2, cfg.tileH / 2);
  ctx.rotate((cfg.rotate * Math.PI) / 180);
}
export function paintWatermarkText(
  ctx: WatermarkTextContext,
  cfg: WatermarkConfig,
): void {
  ctx.font = `${cfg.fontSize}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
  ctx.fillStyle = cfg.fontColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const lineHeight = cfg.fontSize * 1.45,
    startY = (-(cfg.lines.length - 1) * lineHeight) / 2;
  cfg.lines.forEach((line, index) =>
    ctx.fillText(line, 0, startY + index * lineHeight, cfg.width),
  );
}
