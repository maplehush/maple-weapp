export interface ComponentLookupOptions {
  selector?: string;
  context?: WechatMiniprogram.Page.TrivialInstance | WechatMiniprogram.Component.TrivialInstance;
}

/**
 * 获取当前栈顶页面或指定上下文中的组件实例
 * 允许外部直接调用 Toast.info('...') / Dialog.confirm({...}) 而无需手动传 context: this
 */
export function getComponentInstance<T = WechatMiniprogram.Component.TrivialInstance>(
  defaultSelector: string,
  options: ComponentLookupOptions = {}
): T | null {
  const selector = options.selector || defaultSelector;
  const ctx = options.context || getCurrentPage();
  if (!ctx || typeof ctx.selectComponent !== 'function') {
    return null;
  }
  try {
    return (ctx.selectComponent(selector) as unknown as T) || null;
  } catch {
    return null;
  }
}

export function getCurrentPage(): WechatMiniprogram.Page.TrivialInstance | null {
  const pages = typeof getCurrentPages === 'function' ? getCurrentPages() : [];
  if (!pages || pages.length === 0) return null;
  return pages[pages.length - 1] || null;
}
