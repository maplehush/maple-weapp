export interface MFormRule {
  required?: boolean;
  message?: string;
  min?: number;
  max?: number;
  pattern?: RegExp;
  validator?: (
    value: unknown,
    model: Record<string, unknown>,
  ) => boolean | string | Promise<boolean | string>;
}

export type MFormRules = Record<string, MFormRule[]>;

export interface MFormValidateError {
  name: string;
  message: string;
}
