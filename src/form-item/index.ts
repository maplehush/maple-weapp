import { SuperComponent } from "../common/super-component";
import { addUnit } from "../common/utils/validator";
import { animateShake } from "../common/utils/animate";

SuperComponent({
  externalClasses: ["m-class", "m-class-header", "m-class-body"],

  relations: {
    "../form/index": {
      type: "ancestor",
      linked(target) {
        target.syncItemConfig(this);
      },
      unlinked() {
        this.syncFromForm({
          layout: "vertical",
          labelWidth: "160rpx",
          labelAlign: "left",
          colon: false,
          autoRequired: false,
        });
        this.setValidateState("", "");
      },
    },
  },

  properties: {
    rules: { type: Array, value: [] },
    labelWidth: { type: null, value: "" },
    extra: { type: String, value: "" },
    shakeOnError: { type: null, value: null },
    name: { type: String, value: "" },
    label: { type: String, value: "" },
    required: { type: Boolean, value: false },
    help: { type: String, value: "" },
    validateStatus: { type: String, value: "" },
  },

  data: {
    disabled: false,
    readonly: false,
    border: true,
    requiredMark: true,
    formLayout: "vertical",
    formLabelWidth: "160rpx",
    formLabelAlign: "left",
    formColon: false,
    autoRequired: false,
    innerStatus: "",
    errorMessage: "",
  },

  observers: {
    "name, rules, labelWidth, required"() {
      this.setValidateState("", "");
      this.getRelationNodes("../form/index").forEach((form) =>
        form.syncItemConfig(this),
      );
    },
  },
  methods: {
    syncFromForm(cfg: {
      layout: string;
      labelWidth: string;
      labelAlign: string;
      colon: boolean;
      autoRequired: boolean;
      disabled?: boolean;
      readonly?: boolean;
      border?: boolean;
      requiredMark?: boolean;
    }) {
      this.setData({
        formLayout: cfg.layout,
        formLabelWidth: addUnit(this.data.labelWidth) || cfg.labelWidth,
        disabled: Boolean(cfg.disabled),
        readonly: Boolean(cfg.readonly),
        border: cfg.border !== false,
        requiredMark: cfg.requiredMark !== false,
        formLabelAlign: cfg.labelAlign,
        formColon: cfg.colon,
        autoRequired: cfg.autoRequired,
      });
    },

    scrollIntoView() {
      const query = wx.createSelectorQuery();
      query.selectViewport().scrollOffset();
      query.exec((res) => {
        this.$rect(".m-form-item").then((rect) => {
          if (rect)
            wx.pageScrollTo({
              scrollTop: Math.max(0, (res[0]?.scrollTop || 0) + rect.top - 100),
              duration: 240,
            });
        });
      });
    },
    setValidateState(status: string, message: string, shouldShake = false) {
      this.setData({ innerStatus: status, errorMessage: message });
      if (status === "error" && shouldShake) {
        animateShake(this, ".m-form-item__control");
      }
    },
  },
});
