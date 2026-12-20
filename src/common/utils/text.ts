export type MTextType =
  | "default"
  | "primary"
  | "secondary"
  | "muted"
  | "success"
  | "warning"
  | "danger";
export type MTextMode = "text" | "price" | "phone" | "name" | "date";
export type MTextDecoration = "none" | "underline" | "line-through";
const pad = (n: number) => String(n).padStart(2, "0");
export function formatDateText(raw: unknown, pattern: string) {
  const text = String(raw ?? "").trim();
  if (!text) return "";
  let date: Date;
  if (typeof raw === "number" || /^[+-]?\d{10,}(?:\.\d+)?$/.test(text)) {
    const value = Number(raw),
      seconds = Math.abs(value) >= 1e9 && Math.abs(value) < 1e10;
    date = new Date(seconds ? value * 1000 : value);
  } else {
    const local =
      /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[T ](\d{1,2}):(\d{1,2})(?::(\d{1,2})(?:\.(\d{1,3}))?)?)?$/.exec(
        text,
      );
    if (local) {
      const [y, m, d, h, min, s] = [
        Number(local[1]),
        Number(local[2]),
        Number(local[3]),
        Number(local[4] || 0),
        Number(local[5] || 0),
        Number(local[6] || 0),
      ];
      date = new Date(0);
      date.setFullYear(y, m - 1, d);
      date.setHours(h, min, s, Number((local[7] || "0").padEnd(3, "0")));
      if (
        date.getFullYear() !== y ||
        date.getMonth() !== m - 1 ||
        date.getDate() !== d ||
        date.getHours() !== h ||
        date.getMinutes() !== min ||
        date.getSeconds() !== s
      )
        return String(raw ?? "");
    } else if (/^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:?\d{2})$/i.test(text))
      date = new Date(text);
    else return String(raw ?? "");
  }
  if (!Number.isFinite(date.getTime())) return String(raw ?? "");
  const values: Record<string, string> = {
    YYYY: String(date.getFullYear()).padStart(4, "0"),
    MM: pad(date.getMonth() + 1),
    DD: pad(date.getDate()),
    HH: pad(date.getHours()),
    mm: pad(date.getMinutes()),
    ss: pad(date.getSeconds()),
  };
  return pattern.replace(/YYYY|MM|DD|HH|mm|ss/g, (token) => values[token]);
}
export function formatPhoneText(raw: unknown, encrypt: boolean) {
  const text = String(raw ?? "").trim();
  if (!encrypt || text.length < 7) return text;
  const suffix = Math.min(4, text.length - 4);
  return (
    text.slice(0, 3) +
    "*".repeat(text.length - 3 - suffix) +
    text.slice(-suffix)
  );
}
export function formatNameText(raw: unknown, encrypt: boolean) {
  const chars = Array.from(String(raw ?? "").trim());
  if (!encrypt || chars.length <= 1) return chars.join("");
  return chars.length === 2
    ? chars[0] + "*"
    : chars[0] + "*".repeat(chars.length - 2) + chars[chars.length - 1];
}
export function parsePriceParts(raw: unknown, decimals = 2) {
  const value = Number(raw),
    places = Number.isFinite(decimals)
      ? Math.max(0, Math.min(20, Math.floor(decimals)))
      : 2;
  if (!Number.isFinite(value))
    return { intPart: String(raw ?? ""), decPart: "", valid: false };
  const [integer, fraction] = value.toFixed(places).split(".");
  return {
    intPart: integer.replace(/\B(?=(\d{3})+(?!\d))/g, ","),
    decPart: fraction !== undefined ? "." + fraction : "",
    valid: true,
  };
}
export function textDisplay(
  raw: unknown,
  mode: string,
  encrypt: boolean,
  pattern: string,
  currency: string,
  decimals: number,
) {
  let displayText = String(raw ?? ""),
    priceInt = "",
    priceDec = "",
    priceValid = false;
  if (mode === "price") {
    const parts = parsePriceParts(raw, decimals);
    priceInt = parts.intPart;
    priceDec = parts.decPart;
    priceValid = parts.valid;
    displayText = parts.valid ? currency + priceInt + priceDec : priceInt;
  } else if (mode === "phone") displayText = formatPhoneText(raw, encrypt);
  else if (mode === "name") displayText = formatNameText(raw, encrypt);
  else if (mode === "date")
    displayText = formatDateText(raw, pattern || "YYYY-MM-DD");
  return { displayText, priceInt, priceDec, priceValid };
}
