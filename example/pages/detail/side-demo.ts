import { createScrollLink } from "../shared/scroll-link";
type Page = WechatMiniprogram.Page.TrivialInstance;
const states = new WeakMap<
  object,
  { controller: ReturnType<typeof createScrollLink>; version: number }
>();
function stateFor(page: Page) {
  let state = states.get(page);
  if (!state) {
    state = {
      controller: createScrollLink((index) => {
        if (states.has(page) && page.data.sideValue !== index)
          page.setData({ sideValue: index });
      }),
      version: 0,
    };
    states.set(page, state);
  }
  return state;
}
export const sideDemoMethods = {
  setupSideDemo(this: Page) {
    if (this._detailDetached) return;
    if (this.data.comp !== "side-bar") return;
    const state = stateFor(this),
      version = ++state.version;
    wx.nextTick(() => {
      if (states.get(this) !== state) return;
      const query = this.createSelectorQuery();
      query.select("#sidebar-right-scroll").boundingClientRect();
      query.selectAll(".demo-side-group").boundingClientRect();
      query.exec((result) => {
        if (states.get(this) !== state || state.version !== version) return;
        const rect = result[0],
          sections = result[1];
        if (!rect || !sections?.length) return;
        state.controller.geometry(
          sections.map(
            (section: WechatMiniprogram.BoundingClientRectCallbackResult) =>
              Math.max(0, section.top - sections[0].top),
          ),
          rect.height,
        );
      });
    });
  },
  cleanupSideDemo(this: Page) {
    states.get(this)?.controller.dispose();
    states.delete(this);
  },
  onSideChange(
    this: Page,
    e: WechatMiniprogram.CustomEvent<{ value: number }>,
  ) {
    if (this._detailDetached) return;
    const index = Number(e.detail.value);
    if (
      !Number.isInteger(index) ||
      index < 0 ||
      index >= this.data.sideCategories.length
    )
      return;
    stateFor(this).controller.tap();
    this.setData({ sideValue: index, sideTarget: "" }, () => {
      if (states.has(this)) this.setData({ sideTarget: `side-group-${index}` });
    });
  },
  onSideTouch(this: Page) {
    states.get(this)?.controller.release();
  },
  onSideScroll(this: Page, e: WechatMiniprogram.ScrollViewScroll) {
    states
      .get(this)
      ?.controller.scroll(e.detail.scrollTop, e.detail.scrollHeight);
  },
};
