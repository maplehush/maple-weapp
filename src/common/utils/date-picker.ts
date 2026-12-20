export type MDateTimeMode = "date" | "year-month" | "time" | "datetime";
export interface DatePickerConfig {
  mode: string;
  value: unknown;
  startYear: number;
  endYear: number;
  start?: unknown;
  end?: unknown;
}
export type DateParts = [number, number, number, number, number];
const pad = (n: number) => String(n).padStart(2, "0");
export function monthDays(y: number, m: number): number {
  return m === 2
    ? y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)
      ? 29
      : 28
    : [4, 6, 9, 11].includes(m)
      ? 30
      : 31;
}
const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, Number.isFinite(n) ? Math.floor(n) : min));
function normalize(p: number[]): DateParts {
  const y = clamp(p[0], 1, 9999),
    m = clamp(p[1], 1, 12);
  return [
    y,
    m,
    clamp(p[2], 1, monthDays(y, m)),
    clamp(p[3], 0, 23),
    clamp(p[4], 0, 59),
  ];
}
function parse(value: unknown, mode: string, fallback: DateParts): DateParts {
  if (typeof value === "number" && Number.isFinite(value)) {
    const d = new Date(value);
    if (!Number.isNaN(d.getTime()))
      return normalize([
        d.getFullYear(),
        d.getMonth() + 1,
        d.getDate(),
        d.getHours(),
        d.getMinutes(),
      ]);
  }
  if (typeof value !== "string" || !value.trim()) return [...fallback];
  const match =
    mode === "time"
      ? /^(\d{1,2}):(\d{1,2})$/.exec(value.trim())
      : /^(\d{1,4})-(\d{1,2})(?:-(\d{1,2}))?(?:[ T](\d{1,2}):(\d{1,2}))?$/.exec(
          value.trim(),
        );
  if (!match) return [...fallback];
  return normalize(
    mode === "time"
      ? [2000, 1, 1, +match[1], +match[2]]
      : [
          +match[1],
          +match[2],
          +(match[3] || 1),
          +(match[4] || 0),
          +(match[5] || 0),
        ],
  );
}
function project(p: DateParts, mode: string): DateParts {
  if (mode === "time") return [2000, 1, 1, p[3], p[4]];
  if (mode === "year-month") return [p[0], p[1], 1, 0, 0];
  if (mode === "date") return [p[0], p[1], p[2], 0, 0];
  return p;
}
function rank(p: DateParts): number {
  return (((p[0] * 12 + p[1]) * 32 + p[2]) * 24 + p[3]) * 60 + p[4];
}
export function buildDateState(config: DatePickerConfig, draft?: DateParts) {
  const now = new Date();
  const fallback: DateParts = [
    now.getFullYear(),
    now.getMonth() + 1,
    now.getDate(),
    now.getHours(),
    now.getMinutes(),
  ];
  const mode: MDateTimeMode = [
    "date",
    "year-month",
    "time",
    "datetime",
  ].includes(config.mode)
    ? (config.mode as MDateTimeMode)
    : "date";
  const sy = clamp(config.startYear, 1, 9999),
    ey = clamp(config.endYear, sy, 9999);
  let low = project(parse(config.start, mode, [sy, 1, 1, 0, 0]), mode),
    high = project(parse(config.end, mode, [ey, 12, 31, 23, 59]), mode);
  if (mode !== "time") {
    low = normalize([clamp(low[0], sy, ey), ...low.slice(1)]);
    high = normalize([clamp(high[0], sy, ey), ...high.slice(1)]);
  }
  if (rank(high) < rank(low)) high = [...low];
  let target = project(
    normalize(draft || parse(config.value, mode, fallback)),
    mode,
  );
  if (rank(target) < rank(low)) target = [...low];
  if (rank(target) > rank(high)) target = [...high];
  const fields =
    mode === "time"
      ? [3, 4]
      : mode === "year-month"
        ? [0, 1]
        : mode === "datetime"
          ? [0, 1, 2, 3, 4]
          : [0, 1, 2];
  const columns: Array<Array<{ label: string; value: number }>> = [];
  const selectedIndexes: number[] = [];
  const result: DateParts =
    mode === "time" ? [2000, 1, 1, 0, 0] : [sy, 1, 1, 0, 0];
  fields.forEach((field, position) => {
    const prefix = fields.slice(0, position);
    const baseMin = [sy, 1, 1, 0, 0][field],
      baseMax = [ey, 12, monthDays(result[0], result[1]), 23, 59][field];
    const min = prefix.every((i) => result[i] === low[i])
      ? Math.max(baseMin, low[field])
      : baseMin;
    const max = prefix.every((i) => result[i] === high[i])
      ? Math.min(baseMax, high[field])
      : baseMax;
    result[field] = clamp(target[field], min, max);
    columns.push(
      Array.from({ length: max - min + 1 }, (_, i) => ({
        label: `${field === 0 ? String(i + min) : pad(i + min)}${["年", "月", "日", "时", "分"][field]}`,
        value: i + min,
      })),
    );
    selectedIndexes.push(result[field] - min);
  });
  const date = `${String(result[0]).padStart(4, "0")}-${pad(result[1])}`;
  const value =
    mode === "time"
      ? `${pad(result[3])}:${pad(result[4])}`
      : mode === "year-month"
        ? date
        : mode === "datetime"
          ? `${date}-${pad(result[2])} ${pad(result[3])}:${pad(result[4])}`
          : `${date}-${pad(result[2])}`;
  return { columns, selectedIndexes, parts: result, fields, value };
}
