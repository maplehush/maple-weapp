import { getCatalogStats } from '../shared/registry';
import { getPreviewTheme, getThemeVars, PRIMARY_PRESETS, setPreviewTheme, syncNativeChrome } from '../../utils/theme';

Page({
  data: {
    theme: 'light' as 'light' | 'dark',
    primaryKey: 'default',
    themeVars: {} as Record<string, string>,
    presets: PRIMARY_PRESETS,
    stats: getCatalogStats(),
  },

  onShow() {
    const { mode, primaryKey } = getPreviewTheme();
    syncNativeChrome(mode);
    this.setData({
      theme: mode,
      primaryKey,
      themeVars: getThemeVars(primaryKey),
    });
  },

  onToggleDark(e: WechatMiniprogram.CustomEvent<{ value: boolean }>) {
    const nextMode = e.detail.value ? 'dark' : 'light';
    const next = setPreviewTheme({ mode: nextMode });
    this.setData({ theme: next.mode, themeVars: getThemeVars(next.primaryKey, next.mode) });
  },

  onSelectPrimary(e: WechatMiniprogram.BaseEvent) {
    const key = e.currentTarget.dataset.key as string;
    if (!key) return;
    const next = setPreviewTheme({ primaryKey: key });
    this.setData({
      primaryKey: next.primaryKey,
      themeVars: getThemeVars(next.primaryKey),
    });
  },

  onTabChange(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    if (e.detail.value === 'components') {
      wx.redirectTo({ url: '/pages/index/index' });
    }
  },
});
