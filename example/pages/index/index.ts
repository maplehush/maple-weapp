import { getInitialThemeData } from "../../utils/theme";
import {
  attachTabTheme,
  detachTabTheme,
  showNativeTab,
} from "../../utils/tab-page";
import {
  COMPONENT_COUNT,
  CATEGORY_COMPONENT_COUNT,
  CATEGORY_COUNT,
} from "../shared/component-stats";
import { COMPONENT_GROUPS, findGroupById } from "../shared/registry";

Page({
  data: {
    ...getInitialThemeData(),
    componentCount: COMPONENT_COUNT,
    demoCount: CATEGORY_COMPONENT_COUNT,
    categoryCount: CATEGORY_COUNT,
    groups: COMPONENT_GROUPS,
  },

  onLoad() {
    attachTabTheme(this);
  },
  onUnload() {
    detachTabTheme(this);
  },
  onShow() {
    showNativeTab(this, 0);
  },

  onOpenGroup(e: WechatMiniprogram.BaseEvent) {
    const id = e.currentTarget.dataset.id as string;
    if (!findGroupById(id)) return;
    wx.navigateTo({
      url: `/pages/category/index?id=${encodeURIComponent(id)}`,
    });
  },
});
