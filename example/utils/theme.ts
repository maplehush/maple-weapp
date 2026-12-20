export type PreviewThemeMode = "light" | "dark";

export interface PrimaryPreset {
  key: "default" | "maple" | "sakura" | "emerald" | "nebula";
  label: string;
  light: string;
  lightRgb: string;
  dark: string;
  darkRgb: string;
}

export const PRIMARY_PRESETS: PrimaryPreset[] = [
  {
    key: "default",
    label: "默认蓝",
    light: "#1677FF",
    lightRgb: "22 119 255",
    dark: "#3C89E8",
    darkRgb: "60 137 232",
  },
  {
    key: "maple",
    label: "炽枫橙",
    light: "#FA541C",
    lightRgb: "250 84 28",
    dark: "#FF6B35",
    darkRgb: "255 107 53",
  },
  {
    key: "sakura",
    label: "绯樱红",
    light: "#E11D48",
    lightRgb: "225 29 72",
    dark: "#FB7185",
    darkRgb: "251 113 133",
  },
  {
    key: "emerald",
    label: "翡翠绿",
    light: "#00A870",
    lightRgb: "0 168 112",
    dark: "#23C38B",
    darkRgb: "35 195 139",
  },
  {
    key: "nebula",
    label: "星云紫",
    light: "#722ED1",
    lightRgb: "114 46 209",
    dark: "#9254DE",
    darkRgb: "146 84 222",
  },
];

const STORAGE_KEY = "maple_ui_preview_theme";

interface PreviewThemeState {
  mode: PreviewThemeMode;
  primaryKey: string;
}

let cachedState: PreviewThemeState | null = null;

export function getPreviewTheme(): PreviewThemeState {
  if (cachedState) return cachedState;
  try {
    const raw = wx.getStorageSync(STORAGE_KEY) as
      Partial<PreviewThemeState> | undefined;
    cachedState = {
      mode: raw?.mode === "dark" ? "dark" : "light",
      primaryKey: PRIMARY_PRESETS.some((p) => p.key === raw?.primaryKey)
        ? raw!.primaryKey!
        : "default",
    };
  } catch {
    cachedState = { mode: "light", primaryKey: "default" };
  }
  return cachedState;
}

export function setPreviewTheme(
  patch: Partial<PreviewThemeState>,
): PreviewThemeState {
  const current = getPreviewTheme();
  const next: PreviewThemeState = {
    mode:
      patch.mode === "dark" || patch.mode === "light"
        ? patch.mode
        : current.mode,
    primaryKey: PRIMARY_PRESETS.some((p) => p.key === patch.primaryKey)
      ? patch.primaryKey!
      : current.primaryKey,
  };
  if (next.mode === current.mode && next.primaryKey === current.primaryKey)
    return current;
  cachedState = next;
  try {
    wx.setStorageSync(STORAGE_KEY, next);
  } catch {
    // 忽略本地存储异常
  }
  syncNativeChrome(next.mode);
  const snapshot = getInitialThemeData();
  listeners.forEach((listener) => listener(snapshot));
  return next;
}

export function getThemeVars(
  primaryKey: string,
  mode: PreviewThemeMode = getPreviewTheme().mode,
): Record<string, string> {
  const target =
    PRIMARY_PRESETS.find((p) => p.key === primaryKey) || PRIMARY_PRESETS[0];
  const color = mode === "dark" ? target.dark : target.light;
  const rgb = mode === "dark" ? target.darkRgb : target.lightRgb;
  return {
    "--m-primary-color": color,
    "--m-primary-rgb": rgb,
    "--m-primary-color-active":
      primaryKey === "default"
        ? mode === "dark"
          ? "#2b6fd6"
          : "#0958d9"
        : `rgb(${rgb} / 88%)`,
    "--m-primary-color-disabled":
      target.key === "default"
        ? mode === "dark"
          ? "#1e4273"
          : "#91caff"
        : `rgb(${rgb} / 45%)`,
    "--m-primary-color-light": `rgb(${rgb} / ${mode === "dark" ? "16%" : "10%"})`,
    "--m-primary-color-border": `rgb(${rgb} / ${mode === "dark" ? "42%" : "32%"})`,
    "--m-primary-focus-ring": `rgb(${rgb} / ${mode === "dark" ? "24%" : "16%"})`,
    "--m-shadow-btn-primary":
      mode === "dark"
        ? "0 4rpx 12rpx rgb(0 0 0 / 35%)"
        : `0 4rpx 0 rgb(${rgb} / 14%)`,
  };
}

export function syncNativeChrome(mode: PreviewThemeMode) {
  const isDark = mode === "dark";
  wx.setNavigationBarColor({
    frontColor: isDark ? "#ffffff" : "#000000",
    backgroundColor: isDark ? "#111214" : "#f5f6f8",
    fail: () => {},
  });
  wx.setBackgroundColor({
    backgroundColor: isDark ? "#111214" : "#f5f6f8",
    backgroundColorTop: isDark ? "#111214" : "#f5f6f8",
    backgroundColorBottom: isDark ? "#111214" : "#f5f6f8",
    fail: () => {},
  });
}

export interface InitialThemeData {
  theme: PreviewThemeMode;
  primaryKey: string;
  themeVars: Record<string, string>;
  themeVarsStyle: string;
}
const listeners = new Set<(data: InitialThemeData) => void>();
export function getInitialThemeData(): InitialThemeData {
  const state = getPreviewTheme(),
    themeVars = getThemeVars(state.primaryKey, state.mode);
  return {
    theme: state.mode,
    primaryKey: state.primaryKey,
    themeVars,
    themeVarsStyle: Object.entries(themeVars)
      .map(([name, value]) => `${name}:${value};`)
      .join(""),
  };
}
export function subscribeThemeChange(
  listener: (data: InitialThemeData) => void,
): () => void {
  listeners.add(listener);
  listener(getInitialThemeData());
  return () => listeners.delete(listener);
}
