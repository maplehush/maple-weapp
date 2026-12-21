import { getInitialThemeData } from "../../utils/theme";
import {
  attachTabTheme,
  detachTabTheme,
  showNativeTab,
} from "../../utils/tab-page";
import { COMPONENT_COUNT } from "../shared/component-stats";
import { getCatalogStats } from "../shared/registry";
import { PRIMARY_PRESETS, setPreviewTheme } from "../../utils/theme";

Page({
  data: {
    ...getInitialThemeData(),
    presets: PRIMARY_PRESETS,
    stats: getCatalogStats(),
    nativeCount: COMPONENT_COUNT,
  },

  onLoad() {
    attachTabTheme(this);
  },
  onUnload() {
    detachTabTheme(this);
  },
  onShow() {
    showNativeTab(this, 1);
  },

  onToggleDark(e: WechatMiniprogram.CustomEvent<{ value: boolean }>) {
    const nextMode = e.detail.value ? "dark" : "light";
    setPreviewTheme({ mode: nextMode });
  },

  onSelectPrimary(e: WechatMiniprogram.BaseEvent) {
    const key = e.currentTarget.dataset.key as string;
    if (!key) return;
    setPreviewTheme({ primaryKey: key });
  },
});
