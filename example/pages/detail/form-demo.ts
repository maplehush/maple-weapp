import { Toast, type UploadFileItem } from "maple-weapp";
const revisions = new WeakMap<object, number>();
function invalidate(page: Page) {
  revisions.set(page, (revisions.get(page) || 0) + 1);
  if (page.data.demoSubmitting) page.setData({ demoSubmitting: false });
}
export function disposeFormDemo(page: object) {
  revisions.delete(page);
}
export function createFormModel() {
  return {
    username: "",
    code: "",
    notify: true,
    gender: "",
    tags: [] as string[],
    count: 1,
    score: 0,
    budget: 50,
    city: "",
    birthday: "",
    region: "",
    files: [] as UploadFileItem[],
    remark: "",
  };
}
export const formDemoData = {
  demoSubmitting: false,
  demoLayoutOptions: [
    { label: "横向", value: "horizontal" },
    { label: "纵向", value: "vertical" },
  ],
  demoForm: createFormModel(),
  demoLayout: "vertical",
  demoDisabled: false,
  demoFormMessage: "",
  demoCityVisible: false,
  demoDateVisible: false,
  demoRegionVisible: false,
  demoCityValue: [] as string[],
  demoRegionValue: [] as string[],
  demoCities: [
    { label: "杭州", value: "杭州" },
    { label: "上海", value: "上海" },
    { label: "南京", value: "南京" },
  ],
  demoRegionOptions: [
    {
      label: "浙江",
      value: "zj",
      children: [
        {
          label: "杭州",
          value: "hz",
          children: [
            { label: "西湖区", value: "xh" },
            { label: "滨江区", value: "bj" },
          ],
        },
      ],
    },
    {
      label: "江苏",
      value: "js",
      children: [
        {
          label: "南京",
          value: "nj",
          children: [{ label: "玄武区", value: "xw" }],
        },
      ],
    },
  ],
  demoRules: {
    username: [{ required: true, message: "请输入姓名" }, { max: 50 }],
    code: [
      { required: true, message: "请输入验证码" },
      { pattern: /^\d{4}$/, message: "请输入 4 位数字验证码" },
    ],
    gender: [{ required: true, message: "请选择性别" }],
    tags: [{ required: true, message: "请选择兴趣标签" }],
    count: [{ min: 1, max: 10 }],
    score: [{ min: 1, message: "请为服务评分" }],
    budget: [{ min: 0, max: 100 }],
    city: [{ required: true, message: "请选择城市" }],
    birthday: [{ required: true, message: "请选择出生日期" }],
    region: [{ required: true, message: "请选择收货地址" }],
    remark: [{ max: 120 }],
  },
};
type Page = WechatMiniprogram.Page.TrivialInstance;
export const formDemoMethods = {
  onDemoField(
    this: Page,
    e: WechatMiniprogram.CustomEvent<{ value: unknown }>,
  ) {
    if (this.data.demoDisabled) return;
    invalidate(this);
    const field = e.currentTarget.dataset.field;
    if (
      ![
        "username",
        "code",
        "notify",
        "gender",
        "tags",
        "count",
        "score",
        "budget",
        "remark",
      ].includes(field)
    )
      return;
    this.setData({ [`demoForm.${field}`]: e.detail.value });
    void this.selectComponent("#demo-form")?.validateField(field);
  },
  onDemoLayoutChange(
    this: Page,
    e: WechatMiniprogram.CustomEvent<{ value: string }>,
  ) {
    if (["horizontal", "vertical"].includes(e.detail.value))
      this.setData({ demoLayout: e.detail.value });
  },
  onDemoLayout(this: Page) {
    this.setData({
      demoLayout:
        this.data.demoLayout === "vertical" ? "horizontal" : "vertical",
    });
  },
  onDemoDisabled(
    this: Page,
    e: WechatMiniprogram.CustomEvent<{ value: boolean }>,
  ) {
    invalidate(this);
    this.setData({
      demoDisabled: e.detail.value,
      ...(e.detail.value
        ? {
            demoCityVisible: false,
            demoDateVisible: false,
            demoRegionVisible: false,
          }
        : {}),
    });
  },
  onDemoOpen(this: Page, e: WechatMiniprogram.TouchEvent) {
    if (this.data.demoDisabled) return;
    const key = e.currentTarget.dataset.key;
    if (
      ["demoCityVisible", "demoDateVisible", "demoRegionVisible"].includes(key)
    )
      this.setData({ [key]: true });
  },
  onDemoSelectorVisible(
    this: Page,
    e: WechatMiniprogram.CustomEvent<{ visible: boolean }>,
  ) {
    const key = e.currentTarget.dataset.key;
    if (
      ["demoCityVisible", "demoDateVisible", "demoRegionVisible"].includes(key)
    )
      this.setData({ [key]: e.detail.visible && !this.data.demoDisabled });
  },
  onDemoCity(
    this: Page,
    e: WechatMiniprogram.CustomEvent<{ value: string[]; label: string[] }>,
  ) {
    if (this.data.demoDisabled) return;
    invalidate(this);
    this.setData({
      demoCityValue: e.detail.value,
      "demoForm.city": e.detail.label.join(" / "),
    });
    void this.selectComponent("#demo-form")?.validateField("city");
  },
  onDemoDate(this: Page, e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    if (this.data.demoDisabled) return;
    invalidate(this);
    this.setData({ "demoForm.birthday": e.detail.value });
    void this.selectComponent("#demo-form")?.validateField("birthday");
  },
  onDemoRegion(
    this: Page,
    e: WechatMiniprogram.CustomEvent<{ value: string[]; label: string[] }>,
  ) {
    if (this.data.demoDisabled) return;
    invalidate(this);
    this.setData({
      demoRegionValue: e.detail.value,
      "demoForm.region": e.detail.label.join(" / "),
    });
    void this.selectComponent("#demo-form")?.validateField("region");
  },
  onDemoFilesAdd(
    this: Page,
    e: WechatMiniprogram.CustomEvent<{ files: UploadFileItem[] }>,
  ) {
    if (!this.data.demoDisabled) {
      invalidate(this);
      this.setData({
        "demoForm.files": [
          ...this.data.demoForm.files,
          ...e.detail.files,
        ].slice(0, 3),
      });
    }
  },
  onDemoFilesRemove(
    this: Page,
    e: WechatMiniprogram.CustomEvent<{ index: number }>,
  ) {
    if (!this.data.demoDisabled) {
      invalidate(this);
      this.setData({
        "demoForm.files": this.data.demoForm.files.filter(
          (_: unknown, i: number) => i !== e.detail.index,
        ),
      });
    }
  },
  async onDemoSubmit(this: Page) {
    if (this.data.demoDisabled || this.data.demoSubmitting) return;
    invalidate(this);
    const revision = revisions.get(this);
    this.setData({ demoSubmitting: true });
    const form = this.selectComponent("#demo-form"),
      result = await form?.validate();
    if (revisions.get(this) !== revision) return;
    if (!result) {
      this.setData({ demoSubmitting: false });
      return;
    }
    const name = String(this.data.demoForm.username);
    if (name.trim()) {
      await new Promise((resolve) => setTimeout(resolve, 240));
      if (
        revisions.get(this) !== revision ||
        this.data.demoDisabled ||
        name !== this.data.demoForm.username
      )
        return;
      if (name === "已存在") {
        const message = "姓名已存在，请更换";
        this.selectComponent("#demo-username")?.setValidateState(
          "error",
          message,
        );
        this.selectComponent("#demo-username")?.scrollIntoView();
        result.errors = [
          { name: "username", message },
          ...result.errors.filter(
            (error: { name: string }) => error.name !== "username",
          ),
        ];
        result.valid = false;
      }
    }
    if (revisions.get(this) !== revision) return;
    this.setData({
      demoSubmitting: false,
      demoFormMessage: result.valid
        ? "校验通过"
        : result.errors
            .map((error: { message: string }) => error.message)
            .join("；"),
    });
    Toast.info({
      message: result.valid ? "校验通过" : "请修正表单",
      context: this,
    });
  },
  onDemoClear(this: Page) {
    invalidate(this);
    this.selectComponent("#demo-form")?.clearValidate();
    this.setData({ demoFormMessage: "" });
  },
  onDemoReset(this: Page) {
    invalidate(this);
    this.selectComponent("#demo-form")?.clearValidate();
    this.setData({
      demoForm: createFormModel(),
      demoFormMessage: "",
      demoCityValue: [],
      demoRegionValue: [],
      demoCityVisible: false,
      demoDateVisible: false,
      demoRegionVisible: false,
    });
  },
};
