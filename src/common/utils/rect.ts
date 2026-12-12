export type RectResult = WechatMiniprogram.BoundingClientRectCallbackResult;

export function getRect(
  context: WechatMiniprogram.Component.TrivialInstance,
  selector: string
): Promise<RectResult | null> {
  return new Promise((resolve) => {
    context
      .createSelectorQuery()
      .select(selector)
      .boundingClientRect((res) => {
        resolve(res || null);
      })
      .exec();
  });
}

export function getAllRect(
  context: WechatMiniprogram.Component.TrivialInstance,
  selector: string
): Promise<RectResult[]> {
  return new Promise((resolve) => {
    context
      .createSelectorQuery()
      .selectAll(selector)
      .boundingClientRect((res) => {
        resolve(Array.isArray(res) ? res : []);
      })
      .exec();
  });
}
