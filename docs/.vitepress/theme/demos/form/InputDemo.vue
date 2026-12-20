<script setup lang="ts">
import { onUnmounted, ref, useId } from 'vue';
import { createCountdown } from '../../../../../src/common/utils/countdown';

const variant = ref('outlined');
const status = ref('');
const paddingless = ref(false);
const value = ref('');
const nickname = ref('Maple');
const password = ref('123456');
const visiblePassword = ref(false);
const remaining = ref(0);
const code = ref('');
const id = useId();
const countdown = createCountdown({
  duration: 59,
  onTick: (value) => {
    remaining.value = value;
  },
});
function sendCode() {
  if (!countdown.isRunning()) countdown.start();
}
onUnmounted(countdown.stop);
</script>
<template>
  <h3 class="mp-sec">形态与默认内边距</h3>
  <div class="mp-wrap-row">
    <button
      v-for="item in ['outlined', 'filled', 'borderless', 'underlined']"
      :key="item"
      type="button"
      class="mp-btn mp-btn--sm"
      :class="variant === item ? 'mp-btn--primary' : 'mp-btn--default'"
      :aria-pressed="variant === item"
      @click="variant = item"
    >
      {{ item }}
    </button>
  </div>
  <label class="mp-cell"
    ><span>取消水平内边距</span
    ><input v-model="paddingless" type="checkbox" aria-label="paddingless"
  /></label>
  <div class="input-control" :class="[variant, status, { paddingless }]">
    <input
      v-model="value"
      type="text"
      aria-label="形态与校验态演示"
      :aria-invalid="status === 'error'"
      :placeholder="`当前形态：${variant}`"
    />
  </div>
  <p v-if="status" class="input-message" :class="status">
    {{ status === 'error' ? '请输入有效内容' : '请确认输入内容' }}
  </p>
  <h3 class="mp-sec">校验状态</h3>
  <div class="mp-wrap-row">
    <button
      v-for="item in ['', 'warning', 'error']"
      :key="item"
      type="button"
      class="mp-btn mp-btn--sm"
      :class="status === item ? 'mp-btn--primary' : 'mp-btn--default'"
      :aria-pressed="status === item"
      @click="status = item"
    >
      {{ item || '正常' }}
    </button>
  </div>
  <h3 class="mp-sec">密码与清除</h3>
  <div class="input-control">
    <label :for="`${id}-nickname`">昵称</label
    ><input :id="`${id}-nickname`" v-model="nickname" />
    <button
      v-if="nickname"
      type="button"
      class="mp-icon-action"
      aria-label="清空昵称"
      @click="nickname = ''"
    >
      <span class="m-icon-glyph m-icon-x" aria-hidden="true" />
    </button>
  </div>
  <div class="input-control spaced">
    <label :for="`${id}-password`">密码</label
    ><input
      :id="`${id}-password`"
      v-model="password"
      :type="visiblePassword ? 'text' : 'password'"
      autocomplete="off"
    />
    <button
      type="button"
      class="mp-icon-action"
      :aria-label="visiblePassword ? '隐藏密码' : '显示密码'"
      @click="visiblePassword = !visiblePassword"
    >
      <span
        class="m-icon-glyph"
        :class="visiblePassword ? 'm-icon-eye-off' : 'm-icon-eye'"
        aria-hidden="true"
      />
    </button>
  </div>
  <h3 class="mp-sec">验证码倒计时</h3>
  <div class="input-control code-control">
    <input
      v-model="code"
      aria-label="验证码"
      maxlength="6"
      inputmode="numeric"
      placeholder="6 位验证码"
    />
    <button type="button" :disabled="remaining > 0" @click="sendCode">
      {{ remaining ? remaining + 's 后重试' : '发送验证码' }}
    </button>
  </div>

  <h3 class="mp-sec">禁用状态</h3>
  <div class="input-control disabled">
    <input disabled value="禁用输入内容" aria-label="禁用输入" />
  </div>
</template>
<style scoped>
.input-control {
  --input-ring: var(--m-primary-focus-ring);
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  padding: 0 12px;
  border: 1px solid var(--m-border-level-2-color);
  border-radius: 9px;
  background: var(--m-bg-container);
  font-size: 14px;
  transition:
    border-color 150ms,
    box-shadow 150ms;
}
.input-control input {
  flex: 1;
  width: 0;
  min-width: 0;
  height: 40px;
  line-height: 40px;
  background: transparent;
  outline: none;
}
.input-control label {
  flex: none;
}
.input-control:focus-within {
  border-color: var(--m-primary-color);
  box-shadow: 0 0 0 2px var(--input-ring);
}
.input-control.filled {
  background: var(--m-fill-color-1);
  border-color: transparent;
}
.input-control.filled:focus-within {
  background: var(--m-bg-container);
  border-color: var(--m-primary-color);
}
.input-control.underlined {
  border-radius: 0;
  border-width: 0 0 1px;
  background: transparent;
}
.input-control.underlined:focus-within {
  box-shadow: none;
  background: transparent;
}
.input-control.error {
  --input-ring: var(--m-danger-focus-ring);
  border-color: var(--m-danger-color);
}
.input-control.warning {
  --input-ring: var(--m-warning-focus-ring);
  border-color: var(--m-warning-color);
}
.input-control.borderless {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
}
.paddingless {
  padding: 0;
}
.input-message {
  margin-top: 4px;
  font-size: 12px;
}
.input-message.error {
  color: var(--m-danger-color);
}
.input-message.warning {
  color: var(--m-warning-color);
}
.spaced {
  margin-top: 10px;
}
.code-control {
  padding-right: 8px;
}
.code-control button {
  flex: none;
  font-size: 12px;
  color: var(--m-primary-color);
}
.code-control button:disabled {
  color: var(--m-disabled-text);
}
.input-control.disabled {
  background: var(--m-disabled-bg);
  border-color: var(--m-disabled-border);
  color: var(--m-disabled-text);
  box-shadow: none;
}
</style>
