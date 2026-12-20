export type MKeyboardType = "number" | "digit" | "idcard" | "plate" | "random";
export type MKeyboardLayout = "compact" | "standard";
export const DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
export const PROVINCES = [
  "京",
  "津",
  "沪",
  "渝",
  "冀",
  "豫",
  "云",
  "辽",
  "黑",
  "湘",
  "皖",
  "鲁",
  "新",
  "苏",
  "浙",
  "赣",
  "鄂",
  "桂",
  "甘",
  "晋",
  "蒙",
  "陕",
  "吉",
  "闽",
  "贵",
  "粤",
  "青",
  "藏",
  "川",
  "宁",
  "琼",
];

export const PLATE_ALNUM = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "0",
  "Q",
  "W",
  "E",
  "R",
  "T",
  "Y",
  "U",
  "P",
  "A",
  "S",
  "D",
  "F",
  "G",
  "H",
  "J",
  "K",
  "L",
  "Z",
  "X",
  "C",
  "V",
  "B",
  "N",
  "M",
  "学",
  "警",
  "港",
  "澳",
];

export function shuffleDigits(): string[] {
  const arr = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function keyboardInput(
  current: string,
  key: string,
  type: string,
  plateMode: string,
  maxlength: number,
): string | null {
  const allowed =
    type === "plate"
      ? plateMode === "province"
        ? PROVINCES
        : PLATE_ALNUM
      : type === "digit"
        ? [...DIGITS, "."]
        : type === "idcard"
          ? [...DIGITS, "X"]
          : DIGITS;
  if (
    !allowed.includes(key) ||
    (type === "digit" && key === "." && current.includes("."))
  )
    return null;
  if (
    Number.isFinite(maxlength) &&
    maxlength >= 0 &&
    Array.from(current).length >= Math.floor(maxlength)
  )
    return null;
  return current + key;
}
