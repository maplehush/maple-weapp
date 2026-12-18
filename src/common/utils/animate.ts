/** 轻微左右抖动（适用于 Form 校验失败反馈） */
export function animateShake(
  context: WechatMiniprogram.Component.TrivialInstance,
  selector: string,
  duration = 320,
): void {
  if (typeof context.animate !== 'function') return;
  context.animate(
    selector,
    [
      { translateX: 0, offset: 0 },
      { translateX: -6, offset: 0.2 },
      { translateX: 6, offset: 0.4 },
      { translateX: -4, offset: 0.6 },
      { translateX: 4, offset: 0.8 },
      { translateX: 0, offset: 1 },
    ],
    duration,
    () => {
      if (typeof context.clearAnimation === 'function')
        context.clearAnimation(selector);
    },
  );
}

/** 轻量弹性缩放（适用于收藏、徽标跳动） */
export function animatePulse(
  context: WechatMiniprogram.Component.TrivialInstance,
  selector: string,
  duration = 260,
): void {
  if (typeof context.animate !== 'function') return;
  context.animate(
    selector,
    [
      { scale: [1, 1], offset: 0 },
      { scale: [1.14, 1.14], offset: 0.5 },
      { scale: [1, 1], offset: 1 },
    ],
    duration,
    () => {
      if (typeof context.clearAnimation === 'function')
        context.clearAnimation(selector);
    },
  );
}
