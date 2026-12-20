export type MCodeInputVariant = "outlined" | "filled" | "underline";
export type MCodeInputFormatter =
  "none" | "upper" | "lower" | "number" | "alphanumeric";
export type MCodeInputStatus = "default" | "error";
export function codeLength(length: number) {
  return Number.isFinite(length)
    ? Math.max(1, Math.min(128, Math.floor(length)))
    : 6;
}
export function formatCodeValue(
  raw: unknown,
  formatter: string,
  length: number,
) {
  let value = String(raw ?? "");
  if (formatter === "number") value = value.replace(/\D/g, "");
  else if (formatter === "alphanumeric")
    value = value.replace(/[^a-zA-Z0-9]/g, "");
  else if (formatter === "upper") value = value.toUpperCase();
  else if (formatter === "lower") value = value.toLowerCase();
  return Array.from(value).slice(0, codeLength(length)).join("");
}
export function codeCells(
  value: string,
  length: number,
  mask: unknown,
  focused: boolean,
  disabled: boolean,
  separator: string,
  position: number,
) {
  const chars = Array.from(value),
    count = codeLength(length),
    pos =
      Number.isFinite(position) && position > 0
        ? Math.floor(position)
        : Math.floor(count / 2);
  return Array.from({ length: count }, (_, index) => {
    const char = chars[index] || "",
      filled = Boolean(char);
    return {
      index,
      char,
      display:
        filled && typeof mask === "string" && mask.length
          ? mask
          : mask === true
            ? ""
            : char,
      isDot: filled && mask === true,
      filled,
      active:
        focused && !disabled && chars.length < count && index === chars.length,
      showSeparatorAfter:
        Boolean(separator) && index === pos - 1 && index < count - 1,
    };
  });
}
