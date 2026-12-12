export type PreviewThemeMode = 'light' | 'dark';

export interface PrimaryPreset {
  key: string;
  label: string;
  color: string;
  rgb: string;
}

export const PRIMARY_PRESETS: PrimaryPreset[] = [
  { key: 'default', label: '中性默认', color: '#2563EB', rgb: '37 99 235' },
  { key: 'maple', label: '炽枫橙', color: '#FA541C', rgb: '250 84 28' },
  { key: 'ocean', label: '海洋蓝', color: '#0284C7', rgb: '2 132 199' },
  { key: 'forest', label: '森林绿', color: '#059669', rgb: '5 150 105' },
  { key: 'purple', label: '暗夜紫', color: '#7C3AED', rgb: '124 58 237' },
];

const STORAGE_KEY = 'maple_ui_preview_theme';

interface PreviewThemeState {
  mode: PreviewThemeMode;
  primaryKey: string;
}

let cachedState: PreviewThemeState | null = null;

export function getPreviewTheme(): PreviewThemeState {
  if (cachedState) return cachedState;
  try {
    const raw = wx.getStorageSync(STORAGE_KEY) as Partial<PreviewThemeState> | undefined;
    cachedState = {
      mode: raw?.mode === 'dark' ? 'dark' : 'light',
      primaryKey: PRIMARY_PRESETS.some((p) => p.key === raw?.primaryKey) ? raw!.primaryKey! : 'default',
    };
  } catch {
    cachedState = { mode: 'light', primaryKey: 'default' };
  }
  return cachedState;
}

export function setPreviewTheme(patch: Partial<PreviewThemeState>): PreviewThemeState {
  const current = getPreviewTheme();
  const next: PreviewThemeState = {
    mode: patch.mode === 'dark' || patch.mode === 'light' ? patch.mode : current.mode,
    primaryKey: PRIMARY_PRESETS.some((p) => p.key === patch.primaryKey) ? patch.primaryKey! : current.primaryKey,
  };
  cachedState = next;
  try {
    wx.setStorageSync(STORAGE_KEY, next);
  } catch {
    // 忽略本地存储异常
  }
  syncNativeChrome(next.mode);
  return next;
}

export function getThemeVars(primaryKey: string): Record<string, string> {
  const target = PRIMARY_PRESETS.find((p) => p.key === primaryKey) || PRIMARY_PRESETS[0];
  // 主推 --m-primary-color，同时为尚未重构的旧组件保留 --m-brand-color 过渡
  return {
    '--m-primary-color': target.color,
    '--m-primary-rgb': target.rgb,
    '--m-brand-color': target.color,
    '--m-brand-rgb': target.rgb,
  };
}

export function syncNativeChrome(mode: PreviewThemeMode) {
  const isDark = mode === 'dark';
  wx.setNavigationBarColor({
    frontColor: isDark ? '#ffffff' : '#000000',
    backgroundColor: isDark ? '#111114' : '#f7f7f8',
    fail: () => {},
  });
  wx.setBackgroundColor({
    backgroundColor: isDark ? '#111114' : '#f7f7f8',
    backgroundColorTop: isDark ? '#111114' : '#f7f7f8',
    backgroundColorBottom: isDark ? '#111114' : '#f7f7f8',
    fail: () => {},
  });
}
