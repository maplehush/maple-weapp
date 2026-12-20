import { getComponentInstance } from "../common/utils/context";
export type MNotifyType = "primary" | "success" | "warning" | "danger";

export interface MNotifyOptions {
  message: string;
  type?: MNotifyType;
  duration?: number;
  top?: number;
  closable?: boolean;
  selector?: string;
  context?:
    | WechatMiniprogram.Page.TrivialInstance
    | WechatMiniprogram.Component.TrivialInstance;
}

interface NotifyInstance {
  show: (options: MNotifyOptions) => void;
  hide: () => void;
}

function getNotifyInstance(
  options: Pick<MNotifyOptions, "context" | "selector">,
): NotifyInstance | null {
  return getComponentInstance<NotifyInstance>("#m-notify", options);
}

function normalize(
  input: string | MNotifyOptions,
  type?: MNotifyType,
): MNotifyOptions {
  if (typeof input === "string") {
    return { message: input, type: type ?? "primary" };
  }
  return { ...input, type: type ?? input.type ?? "primary" };
}

export const Notify = {
  show(input: string | MNotifyOptions): void {
    const opts = normalize(input);
    const inst = getNotifyInstance(opts);
    if (inst) {
      inst.show(opts);
    } else {
      wx.showToast({
        title: opts.message,
        icon: "none",
        duration: opts.duration ?? 2500,
      });
    }
  },
  primary(input: string | MNotifyOptions): void {
    Notify.show(normalize(input, "primary"));
  },
  success(input: string | MNotifyOptions): void {
    Notify.show(normalize(input, "success"));
  },
  warning(input: string | MNotifyOptions): void {
    Notify.show(normalize(input, "warning"));
  },
  danger(input: string | MNotifyOptions): void {
    Notify.show(normalize(input, "danger"));
  },
  clear(options: Pick<MNotifyOptions, "context" | "selector"> = {}): void {
    getNotifyInstance(options)?.hide();
  },
};
