import type { MFormRule } from "./types";
export type { MFormRule, MFormRules, MFormValidateError } from "./types";
function isEmptyValue(val: unknown): boolean {
  if (val === undefined || val === null) return true;
  if (typeof val === "string") return val.trim().length === 0;
  if (Array.isArray(val)) return val.length === 0;
  return false;
}

export async function validateRules(
  value: unknown,
  rules: MFormRule[],
  model: Record<string, unknown>,
  label = "",
): Promise<string> {
  for (const rule of rules) {
    if (rule.required && isEmptyValue(value)) {
      return rule.message || `${label || "该项"}不能为空`;
    }

    if (isEmptyValue(value) && !rule.validator) {
      continue;
    }

    if (typeof rule.min === "number") {
      const target =
        typeof value === "number"
          ? value
          : typeof value === "string" || Array.isArray(value)
            ? value.length
            : NaN;
      if (!Number.isNaN(target) && target < rule.min) {
        return rule.message || `${label || "该项"}不能小于 ${rule.min}`;
      }
    }

    if (typeof rule.max === "number") {
      const target =
        typeof value === "number"
          ? value
          : typeof value === "string" || Array.isArray(value)
            ? value.length
            : NaN;
      if (!Number.isNaN(target) && target > rule.max) {
        return rule.message || `${label || "该项"}不能大于 ${rule.max}`;
      }
    }

    if (
      rule.pattern &&
      typeof value === "string" &&
      !new RegExp(rule.pattern.source, rule.pattern.flags).test(value)
    ) {
      return rule.message || `${label || "该项"}格式不正确`;
    }

    if (typeof rule.validator === "function") {
      let res;
      try {
        res = await rule.validator(value, model);
      } catch {
        return rule.message || `${label || "该项"}校验未通过`;
      }
      if (res === false) {
        return rule.message || `${label || "该项"}校验未通过`;
      }
      if (typeof res === "string" && res.length > 0) {
        return res;
      }
    }
  }

  return "";
}
