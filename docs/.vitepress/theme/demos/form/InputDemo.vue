<script setup lang="ts">
import { inject, ref, onBeforeUnmount } from 'vue';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey),
  nickname = ref(''),
  password = ref(''),
  code = ref(''),
  show = ref(false),
  seconds = ref(0);
let timer: ReturnType<typeof setInterval> | undefined;
function send() {
  if (seconds.value) return;
  seconds.value = 60;
  toast?.('已模拟发送验证码');
  timer = setInterval(() => {
    seconds.value--;
    if (!seconds.value) clearInterval(timer);
  }, 1000);
}
onBeforeUnmount(() => clearInterval(timer));
</script>
<template>
  <h3 class="m-demo-section-title">基础用法</h3>
  <div class="mp-cell-group">
    <label class="mp-cell"
      ><span>昵称</span
      ><input v-model="nickname" placeholder="请输入昵称" aria-label="昵称" /><button
        v-if="nickname"
        type="button"
        aria-label="清除昵称"
        @click="nickname = ''"
      >
        ×
      </button></label
    >
  </div>
  <h3 class="m-demo-section-title">密码与后缀插槽</h3>
  <div class="mp-cell-group">
    <label class="mp-cell"
      ><span>密码</span
      ><input
        v-model="password"
        :type="show ? 'text' : 'password'"
        placeholder="请输入登录密码"
        aria-label="密码" /><button
        type="button"
        :aria-label="show ? '隐藏密码' : '显示密码'"
        @click="show = !show"
      >
        <i
          :class="['m-icon-glyph', show ? 'm-icon-eye-off' : 'm-icon-eye']"
          aria-hidden="true"
        /></button></label
    ><label class="mp-cell"
      ><span>验证码</span
      ><input
        v-model="code"
        inputmode="numeric"
        maxlength="6"
        placeholder="请输入验证码"
        aria-label="验证码"
      /><button type="button" class="send-code" :disabled="seconds > 0" @click="send">
        {{ seconds ? seconds + '秒后重试' : '获取验证码' }}
      </button></label
    >
  </div>
  <h3 class="m-demo-section-title">错误与禁用态</h3>
  <div class="mp-cell-group">
    <label class="mp-cell"
      ><span>邮箱</span
      ><input value="invalid-email" aria-label="错误邮箱" aria-invalid="true"
    /></label>
    <p class="error">请输入正确的邮箱格式</p>
    <label class="mp-cell"
      ><span>邀请码</span><input value="MAPLE2026" disabled aria-label="禁用邀请码"
    /></label>
  </div>
</template>
<style scoped>
.mp-cell {
  gap: 10px;
  font-size: 12px;
}
.mp-cell > span {
  flex: none;
}
input {
  flex: 1;
  min-width: 0;
  width: 0;
  text-align: right;
  background: transparent;
  color: var(--m-text-primary);
  font-size: 12px;
}
.mp-cell button {
  flex: none;
}
.send-code {
  color: var(--m-primary-color);
  font-size: 11px;
}
.send-code:disabled,
input:disabled {
  color: var(--m-disabled-text);
}
.error {
  font-size: 11px;
  color: var(--m-danger-color);
  padding: 0 12px 8px;
}
</style>
