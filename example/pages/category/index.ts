import { type ComponentItem, findComponentById, findGroupById } from '../shared/registry';
import { getPreviewTheme, getThemeVars, syncNativeChrome } from '../../utils/theme';

Page({
  data: {
    theme: 'light' as 'light' | 'dark',
    themeVars: {} as Record<string, string>,
    title: '组件分类',
    desc: '',
    items: [] as ComponentItem[],
  },

  onLoad(query: Record<string, string | undefined>) {
    const group = findGroupById(query.id || '') || findGroupById('basic');
    if (group) {
      this.setData({
        title: group.title,
        desc: group.desc,
        items: group.items,
      });
    }
  },

  onShow() {
    const { mode, primaryKey } = getPreviewTheme();
    syncNativeChrome(mode);
    this.setData({
      theme: mode,
      themeVars: getThemeVars(primaryKey),
    });
  },

  onOpenDetail(e: WechatMiniprogram.BaseEvent) {
    const id = e.currentTarget.dataset.id as string;
    if (!findComponentById(id)) return;
    wx.navigateTo({
      url: `/pages/detail/index?comp=${encodeURIComponent(id)}`,
    });
  },
});
