export interface NavMetrics {
  statusBarHeight: number;
  navBarHeight: number;
  totalHeight: number;
  capsuleTop: number;
  capsuleHeight: number;
  capsuleWidth: number;
  capsuleRightGap: number;
  windowWidth: number;
  safeAreaBottom: number;
}

let cachedMetrics: NavMetrics | null = null;

export function getNavMetrics(forceRefresh = false): NavMetrics {
  if (cachedMetrics && !forceRefresh) {
    return cachedMetrics;
  }

  let windowInfo: Partial<WechatMiniprogram.WindowInfo> = {};
  try {
    windowInfo = wx.getWindowInfo() || {};
  } catch {
    // Keep Toast and host callers usable when window metrics are unavailable.
  }
  const statusBarHeight =
    typeof windowInfo.statusBarHeight === 'number' &&
    Number.isFinite(windowInfo.statusBarHeight) &&
    windowInfo.statusBarHeight >= 0
      ? windowInfo.statusBarHeight
      : 20;
  const windowWidth =
    typeof windowInfo.windowWidth === 'number' && Number.isFinite(windowInfo.windowWidth) && windowInfo.windowWidth > 0
      ? windowInfo.windowWidth
      : 375;
  const safeAreaBottom =
    windowInfo.safeArea &&
    typeof windowInfo.screenHeight === 'number' &&
    Number.isFinite(windowInfo.screenHeight) &&
    Number.isFinite(windowInfo.safeArea.bottom)
      ? Math.max(0, windowInfo.screenHeight - windowInfo.safeArea.bottom)
      : 0;

  let capsuleTop = statusBarHeight + 6;
  let capsuleHeight = 32;
  let capsuleWidth = 87;
  let capsuleLeft = windowWidth - 94;

  try {
    const rect = wx.getMenuButtonBoundingClientRect();
    if (
      rect &&
      Number.isFinite(rect.height) &&
      rect.height > 0 &&
      Number.isFinite(rect.top) &&
      rect.top > 0 &&
      Number.isFinite(rect.width) &&
      rect.width > 0 &&
      Number.isFinite(rect.left) &&
      rect.left >= 0 &&
      rect.left < windowWidth
    ) {
      capsuleTop = rect.top;
      capsuleHeight = rect.height;
      capsuleWidth = rect.width;
      capsuleLeft = rect.left;
    }
  } catch {
    // 兜底使用默认胶囊几何参数
  }

  const verticalGap = Math.max(4, capsuleTop - statusBarHeight);
  const navBarHeight = capsuleHeight + verticalGap * 2;
  const capsuleRightGap = Math.max(96, windowWidth - capsuleLeft + 8);

  cachedMetrics = {
    statusBarHeight,
    navBarHeight,
    totalHeight: statusBarHeight + navBarHeight,
    capsuleTop,
    capsuleHeight,
    capsuleWidth,
    capsuleRightGap,
    windowWidth,
    safeAreaBottom,
  };

  return cachedMetrics;
}
