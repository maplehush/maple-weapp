import { monthDays } from "./date-picker";
export type MCalendarType = "single" | "multiple" | "range";

export interface MCalendarMark {
  bottom?: string;
  disabled?: boolean;
}

export interface CalendarDayCell {
  key: string;
  day: number;
  timestamp: number;
  empty: boolean;
  disabled: boolean;
  isToday: boolean;
  state: "normal" | "selected" | "start" | "middle" | "end";
  bottomText: string;
}

export const WEEK_LABELS = ["日", "一", "二", "三", "四", "五", "六"];

function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export function toDayStart(input: unknown): number {
  if (input === null || input === undefined || input === "") return NaN;
  let d: Date;
  if (typeof input === "string") {
    const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(input.trim());
    if (!match) return NaN;
    const y = Number(match[1]),
      m = Number(match[2]),
      day = Number(match[3]);
    if (
      y < 1 ||
      y > 9999 ||
      m < 1 ||
      m > 12 ||
      day < 1 ||
      day > monthDays(y, m)
    )
      return NaN;
    d = new Date(0);
    d.setFullYear(y, m - 1, day);
    d.setHours(0, 0, 0, 0);
  } else if (typeof input === "number" && Number.isFinite(input))
    d = new Date(input);
  else if (input instanceof Date) d = new Date(input.getTime());
  else return NaN;
  if (
    Number.isNaN(d.getTime()) ||
    d.getFullYear() < 1 ||
    d.getFullYear() > 9999
  )
    return NaN;
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function formatDateKey(ts: number): string {
  const d = new Date(ts);
  return `${String(d.getFullYear()).padStart(4, "0")}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export interface CalendarConfig {
  type: string;
  minDate: unknown;
  maxDate: unknown;
  marks: Record<string, MCalendarMark>;
  firstDayOfWeek: number;
  startText: string;
  endText: string;
}
export function normalizeSelection(
  value: unknown,
  config: CalendarConfig,
): number[] {
  const raw =
    config.type === "single" ? [value] : Array.isArray(value) ? value : [];
  const min = toDayStart(config.minDate),
    max = toDayStart(config.maxDate);
  let list = raw
    .map(toDayStart)
    .filter(
      (ts) =>
        Number.isFinite(ts) &&
        (!Number.isFinite(min) || ts >= min) &&
        (!Number.isFinite(max) || ts <= max) &&
        !config.marks?.[formatDateKey(ts)]?.disabled,
    )
    .sort((a, b) => a - b);
  if (config.type === "range") return list.slice(0, 2);
  list = [...new Set(list)];
  return config.type === "single" ? list.slice(0, 1) : list;
}
export function calendarMonth(
  year: number,
  month: number,
  selection: number[],
  config: CalendarConfig,
) {
  const first = new Date(0);
  first.setFullYear(year, month - 1, 1);
  first.setHours(0, 0, 0, 0);
  const offset = config.firstDayOfWeek === 1 ? 1 : 0,
    leading = (first.getDay() - offset + 7) % 7;
  const weekdays = [
    ...WEEK_LABELS.slice(offset),
    ...WEEK_LABELS.slice(0, offset),
  ];
  const min = toDayStart(config.minDate),
    max = toDayStart(config.maxDate),
    today = toDayStart(new Date());
  const cells: CalendarDayCell[] = Array.from({ length: leading }, (_, i) => ({
    key: `empty-${i}`,
    day: 0,
    timestamp: 0,
    empty: true,
    disabled: true,
    isToday: false,
    state: "normal",
    bottomText: "",
  }));
  const [start, end] = selection;
  for (let day = 1; day <= monthDays(year, month); day++) {
    const d = new Date(first);
    d.setDate(day);
    const ts = d.getTime(),
      key = formatDateKey(ts),
      mark = config.marks?.[key];
    const disabled =
      (Number.isFinite(min) && ts < min) ||
      (Number.isFinite(max) && ts > max) ||
      Boolean(mark?.disabled);
    let state: CalendarDayCell["state"] = "normal",
      bottomText = mark?.bottom ?? (ts === today ? "今天" : "");
    if (config.type === "range") {
      if (ts === start && ts === end) {
        state = "selected";
        bottomText = `${config.startText}/${config.endText}`;
      } else if (ts === start) {
        state = "start";
        bottomText = config.startText;
      } else if (ts === end) {
        state = "end";
        bottomText = config.endText;
      } else if (
        start !== undefined &&
        end !== undefined &&
        ts > start &&
        ts < end
      )
        state = "middle";
    } else if (selection.includes(ts)) state = "selected";
    cells.push({
      key,
      day,
      timestamp: ts,
      empty: false,
      disabled,
      isToday: ts === today,
      state,
      bottomText,
    });
  }
  const prev = new Date(first);
  prev.setDate(0);
  const next = new Date(first);
  next.setMonth(next.getMonth() + 1);
  const canPrev =
      (year > 1 || month > 1) &&
      (!Number.isFinite(min) || prev.getTime() >= min),
    canNext =
      (year < 9999 || month < 12) &&
      (!Number.isFinite(max) || next.getTime() <= max);
  return {
    days: cells,
    weekdays,
    monthTitle: `${year}年${pad2(month)}月`,
    canPrev,
    canNext,
    canConfirm:
      config.type === "range" ? selection.length === 2 : selection.length > 0,
  };
}
export function selectCalendarDay(
  selection: number[],
  ts: number,
  type: string,
): number[] {
  if (type === "single") return [ts];
  if (type === "multiple")
    return selection.includes(ts)
      ? selection.filter((value) => value !== ts)
      : [...selection, ts].sort((a, b) => a - b);
  return selection.length !== 1 || ts < selection[0]
    ? [ts]
    : [selection[0], ts];
}
