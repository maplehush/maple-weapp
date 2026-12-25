<script setup lang="ts">
import { inject, reactive, ref, useId } from 'vue';
import { validateRules } from '../../../../../src/form/validator';
import type { MFormRules } from '../../../../../src/form/types';
import { demoToastKey } from '../context';
const id = useId(),
  toast = inject(demoToastKey),
  form = reactive({ username: '', phone: '' }),
  errors = ref<Record<string, string>>({}),
  submitting = ref(false),
  submitted = ref(false);
const rules: MFormRules = {
  username: [{ required: true, message: '请输入用户名' }],
  phone: [
    { required: true, message: '请输入手机号' },
    { pattern: /^1\d{10}$/, message: '请输入正确的 11 位手机号' },
  ],
};
let revision = 0;
async function validate(notify = false) {
  const version = ++revision;
  const model = { ...form };
  const entries = await Promise.all(
    (['username', 'phone'] as const).map(
      async (key) => [key, await validateRules(model[key], rules[key], model)] as const,
    ),
  );
  if (version !== revision) return;
  errors.value = Object.fromEntries(entries.filter(([, error]) => error));
  if (notify && !Object.keys(errors.value).length) toast?.('表单校验通过', 'success');
}
async function submit() {
  if (submitting.value) return;
  submitting.value = true;
  submitted.value = true;
  try {
    await validate(true);
  } finally {
    submitting.value = false;
  }
}
function edit() {
  if (submitted.value) void validate();
}
</script>
<template>
  <h3 class="m-demo-section-title">基础校验表单</h3>
  <form class="mp-card simple-form" novalidate @submit.prevent="submit">
    <label :for="id + '-username'"
      ><span><b>*</b> 用户名</span
      ><input
        :id="id + '-username'"
        v-model="form.username"
        placeholder="请输入用户名"
        :aria-invalid="!!errors.username"
        @input="edit"
    /></label>
    <p v-if="errors.username" class="error" role="alert">{{ errors.username }}</p>
    <label :for="id + '-phone'"
      ><span><b>*</b> 手机号</span
      ><input
        :id="id + '-phone'"
        v-model="form.phone"
        type="tel"
        inputmode="numeric"
        maxlength="11"
        placeholder="请输入 11 位手机号"
        :aria-invalid="!!errors.phone"
        @input="edit"
    /></label>
    <p v-if="errors.phone" class="error" role="alert">{{ errors.phone }}</p>
    <button
      type="submit"
      class="mp-btn mp-btn--primary mp-btn--block"
      :disabled="submitting"
    >
      {{ submitting ? '校验中…' : '提交表单' }}
    </button>
  </form>
</template>
<style scoped>
.simple-form {
  padding: 4px 16px 16px;
}
.simple-form label {
  display: block;
  padding: 16px 0;
  border-bottom: 1px solid var(--m-border-color);
  font-size: 13px;
}
.simple-form label span {
  display: block;
  margin-bottom: 10px;
}
.simple-form b,
.error {
  color: var(--m-danger-color);
}
input {
  display: block;
  width: 100%;
  min-width: 0;
  background: transparent;
  font-size: 13px;
  color: var(--m-text-primary);
}
.error {
  font-size: 11px;
  padding: 6px 0;
}
.simple-form > button {
  margin-top: 20px;
}
</style>
