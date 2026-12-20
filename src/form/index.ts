import { SuperComponent } from "../common/super-component";
import type { MFormRule, MFormRules, MFormValidateError } from "./types";

import { validateRules } from "./validator";
import { addUnit } from "../common/utils/validator";
export type MFormLayout = "horizontal" | "vertical";
export type MFormLabelAlign = "left" | "right";

type FormItem = WechatMiniprogram.Component.TrivialInstance & {
  data: {
    name: string;
    rules?: MFormRule[];
    required?: boolean;
    label?: string;
    shakeOnError?: boolean | null;
  };
  syncFromForm: (config: {
    layout: string;
    labelWidth: string;
    labelAlign: string;
    colon: boolean;
    autoRequired: boolean;
    disabled?: boolean;
    readonly?: boolean;
    border?: boolean;
    requiredMark?: boolean;
  }) => void;
  setValidateState: (status: string, message: string, shake?: boolean) => void;
};
const revisions = new WeakMap<object, Map<string, number>>();
function nextRevision(form: object, name: string) {
  let fields = revisions.get(form);
  if (!fields) {
    fields = new Map();
    revisions.set(form, fields);
  }
  const revision = (fields.get(name) || 0) + 1;
  fields.set(name, revision);
  return revision;
}

SuperComponent({
  relations: {
    "../form-item/index": {
      type: "descendant",
      linked(target) {
        this.syncItemConfig(target as FormItem);
      },
    },
  },

  properties: {
    disabled: { type: Boolean, value: false },
    readonly: { type: Boolean, value: false },
    border: { type: Boolean, value: true },
    requiredMark: { type: Boolean, value: true },
    scrollToError: { type: Boolean, value: true },
    model: { type: Object, value: {} },
    rules: { type: Object, value: {} },
    /** 布局方向：horizontal | vertical */
    layout: { type: String, value: "vertical" },
    labelWidth: { type: null, value: "160rpx" },
    labelAlign: { type: String, value: "left" },
    colon: { type: Boolean, value: false },
    shakeOnError: { type: Boolean, value: false },
  },

  lifetimes: {
    detached() {
      revisions.delete(this);
    },
  },
  observers: {
    "layout, labelWidth, labelAlign, colon, rules, disabled, readonly, border, requiredMark"() {
      this.getItems().forEach((item) => this.syncItemConfig(item));
    },
  },

  methods: {
    getItems() {
      return (this.getRelationNodes("../form-item/index") || []) as FormItem[];
    },

    syncItemConfig(target: FormItem) {
      const { layout, labelWidth, labelAlign, colon, rules } = this.data;
      const fieldName = target.data.name as string;
      const fieldRules = [
        ...((rules as MFormRules)?.[fieldName] || []),
        ...(target.data.rules || []),
      ];
      const autoRequired = fieldRules.some((r) => r.required);

      target.syncFromForm({
        layout,
        labelWidth: addUnit(labelWidth) || "160rpx",
        labelAlign,
        colon,
        autoRequired,
        disabled: this.data.disabled,
        readonly: this.data.readonly,
        border: this.data.border,
        requiredMark: this.data.requiredMark,
      });
    },

    async validateField(name: string): Promise<MFormValidateError | null> {
      const revision = nextRevision(this, name);
      const items = this.getItems();
      const target = items.find((item) => item.data.name === name);
      const model = { ...this.data.model } as Record<string, unknown>;
      const rules = [
        ...(((this.data.rules || {}) as MFormRules)[name] || []),
        ...(target?.data.rules || []),
      ];
      if (target?.data.required && !rules.some((rule) => rule.required))
        rules.unshift({ required: true });

      if (!rules.length) {
        target?.setValidateState("", "");
        return null;
      }

      let errorMsg: string | null;
      try {
        errorMsg =
          (await validateRules(
            model[name],
            rules,
            model,
            target?.data.label,
          )) || null;
      } catch {
        errorMsg = "校验未通过";
      }
      if (
        revisions.get(this)?.get(name) !== revision ||
        !target ||
        !this.getItems().includes(target) ||
        target.data.name !== name
      )
        return null;
      if (errorMsg) {
        const itemShake = target?.data.shakeOnError;
        const shouldShake =
          typeof itemShake === "boolean"
            ? itemShake
            : Boolean(this.data.shakeOnError);
        target?.setValidateState("error", errorMsg, shouldShake);
        return { name, message: errorMsg };
      }
      target?.setValidateState("", "");
      return null;
    },

    async validate(): Promise<{
      valid: boolean;
      errors: MFormValidateError[];
    }> {
      const items = this.getItems();
      const errors: MFormValidateError[] = [];

      for (const item of items) {
        const name = item.data.name as string;
        if (!name) continue;
        const err = await this.validateField(name);
        if (err) errors.push(err);
      }

      if (errors.length && this.data.scrollToError) {
        const item = items.find((item) => item.data.name === errors[0].name);
        item?.scrollIntoView?.();
      }
      const result = { valid: errors.length === 0, errors };
      this.$emit("validate", result);
      return result;
    },

    clearValidate(names?: string | string[]) {
      const items = this.getItems();
      items.forEach((item) => {
        if (
          !names ||
          (typeof names === "string"
            ? names === item.data.name
            : names.includes(item.data.name as string))
        ) {
          nextRevision(this, item.data.name);
          item.setValidateState("", "");
        }
      });
    },
  },
});
