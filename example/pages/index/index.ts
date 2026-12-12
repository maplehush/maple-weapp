import { COMPONENT_GROUPS, findGroupById } from '../shared/registry';
import { getPreviewTheme, getThemeVars, syncNativeChrome } from '../../utils/theme';

Page({
  data: {
    theme: 'light' as 'light' | 'dark',
    themeVars: {} as Record<string, string>,
    groups: COMPONENT_GROUPS,
  },

  onShow() {
    const { mode, primaryKey } = getPreviewTheme();
    syncNativeChrome(mode);
    this.setData({
      theme: mode,
      themeVars: getThemeVars(primaryKey),
    });
  },

  onOpenGroup(e: WechatMiniprogram.BaseEvent) {
    const id = e.currentTarget.dataset.id as string;
    if (!findGroupById(id)) return;
    wx.navigateTo({
      url: `/pages/category/index?id=${encodeURIComponent(id)}`,
    });
  },

  onTabChange(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    if (e.detail.value === 'settings') {
      wx.redirectTo({ url: '/pages/mine/index' });
    }
  },
});
