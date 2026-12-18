import { getAllRect, getRect, type RectResult } from './utils/rect';

export interface SuperComponentHelpers {
  $emit: <T = Record<string, unknown>>(
    name: string,
    detail?: T,
    options?: WechatMiniprogram.Component.TriggerEventOption,
  ) => void;
  $nextTick: () => Promise<void>;
  $rect: (selector: string) => Promise<RectResult | null>;
  $allRect: (selector: string) => Promise<RectResult[]>;
}

const baseBehavior = Behavior({
  properties: {
    customStyle: {
      type: String,
      value: '',
    },
  },
  methods: {
    $emit<T = Record<string, unknown>>(
      name: string,
      detail?: T,
      options?: WechatMiniprogram.Component.TriggerEventOption,
    ) {
      this.triggerEvent(name, detail ?? {}, options);
    },
    $nextTick(): Promise<void> {
      return new Promise((resolve) => {
        wx.nextTick(() => resolve());
      });
    },
    $rect(selector: string) {
      return getRect(this, selector);
    },
    $allRect(selector: string) {
      return getAllRect(this, selector);
    },
  },
});

export function SuperComponent<
  TData extends WechatMiniprogram.Component.DataOption = Record<never, never>,
  TProperty extends WechatMiniprogram.Component.PropertyOption = Record<
    never,
    never
  >,
  TMethod extends WechatMiniprogram.Component.MethodOption = Record<
    never,
    never
  >,
  TCustom extends WechatMiniprogram.IAnyObject = Record<never, never>,
  TBehavior extends WechatMiniprogram.Component.BehaviorOption = [],
>(
  spec: WechatMiniprogram.Component.Options<
    TData,
    TProperty,
    TMethod,
    TBehavior,
    TCustom & SuperComponentHelpers
  >,
): string {
  const componentOptions = {
    ...spec,
    behaviors: [baseBehavior, ...(spec.behaviors ?? [])],
    options: {
      virtualHost: true,
      multipleSlots: true,
      styleIsolation: 'isolated' as const,
      ...spec.options,
    },
    externalClasses: ['m-class', ...(spec.externalClasses ?? [])],
  };

  return Component(
    componentOptions as unknown as WechatMiniprogram.Component.Options<
      TData,
      TProperty,
      TMethod,
      WechatMiniprogram.Component.BehaviorOption,
      TCustom & SuperComponentHelpers
    >,
  );
}
