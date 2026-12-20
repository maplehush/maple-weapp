type Page = WechatMiniprogram.Page.TrivialInstance;
const choices: Record<
  string,
  { source: string; title: string; reset?: string }
> = {
  fabTheme: { source: "fabThemes", title: "按钮配色" },
  notifyDuration: { source: "notifyDurationValues", title: "通知时长（ms）" },
  popoverPlacement: { source: "popoverPlacements", title: "气泡方位" },
  codeLength: {
    source: "codeLengths",
    title: "验证码长度",
    reset: "codeValue",
  },
  codeVariant: { source: "codeVariants", title: "验证码变体" },
  codeFormatter: {
    source: "codeFormatters",
    title: "格式化",
    reset: "codeValue",
  },
  keyboardType: {
    source: "keyboardTypes",
    title: "键盘模式",
    reset: "keyboardValue",
  },
  keyboardLayout: { source: "keyboardLayouts", title: "键盘布局" },
};
export const choiceDemoData = {
  choiceVisible: false,
  choiceKey: "",
  choiceTitle: "",
  choiceValue: [] as (string | number)[],
  choiceColumns: [] as { label: string; value: string | number }[],
  notifyDurationValues: [1000, 2500, 5000],
};
export const choiceDemoMethods = {
  onChoiceOpen(this: Page, e: WechatMiniprogram.BaseEvent) {
    const key = e.currentTarget.dataset.key,
      config = choices[key];
    if (!config) return;
    const values = this.data[config.source] as (string | number)[];
    this.setData({
      choiceKey: key,
      choiceTitle: config.title,
      choiceValue: [this.data[key]],
      choiceColumns: values.map((value) => ({ label: String(value), value })),
      choiceVisible: true,
    });
  },
  onChoiceConfirm(
    this: Page,
    e: WechatMiniprogram.CustomEvent<{ value: (string | number)[] }>,
  ) {
    const key = this.data.choiceKey,
      config = choices[key],
      value = e.detail.value[0];
    if (
      !this.data.choiceVisible ||
      !config ||
      !this.data[config.source].includes(value)
    )
      return;
    this.setData({
      [key]: value,
      choiceVisible: false,
      ...(config.reset ? { [config.reset]: "" } : {}),
    });
  },
  onChoiceVisible(
    this: Page,
    e: WechatMiniprogram.CustomEvent<{ visible: boolean }>,
  ) {
    this.setData({ choiceVisible: e.detail.visible });
  },
};
