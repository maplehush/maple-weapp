<script setup lang="ts">
import { ref, useId } from 'vue';

const val = ref('');
const variant = ref<'outlined' | 'filled' | 'borderless' | 'underlined'>(
  'outlined',
);
const status = ref<'' | 'error' | 'warning'>('');
const nickname = ref('Maple');
const password = ref('123456');
const showPassword = ref(false);
const nicknameField = ref<HTMLInputElement>();
const id = useId();

function clearNickname() {
  nickname.value = '';
  nicknameField.value?.focus();
}
</script>

<template>
  <div class="mp-sec"><span class="num">01</span> 切换 4 种形态</div>
  <div
    style="
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 6px;
      margin-bottom: 12px;
    "
  >
    <button
      v-for="v in ['outlined', 'filled', 'borderless', 'underlined'] as const"
      :key="v"
      type="button"
      class="mp-btn mp-btn--sm"
      :class="variant === v ? 'mp-btn--primary' : 'mp-btn--default'"
      :aria-pressed="variant === v"
      @click="variant = v"
    >
      {{ v }}
    </button>
  </div>

  <div class="mp-card" style="margin-bottom: 12px">
    <input
      v-model="val"
      class="mp-input-demo"
      :class="[`mp-input-demo--${variant}`, `mp-input-demo--${status}`]"
      :placeholder="`当前形态：${variant}`"
      :aria-invalid="status === 'error'"
      aria-label="形态与校验态演示"
    />
  </div>

  <div class="mp-sec"><span class="num">02</span> 校验态 (status)</div>
  <div style="display: flex; gap: 6px">
    <button
      type="button"
      class="mp-btn mp-btn--sm"
      :class="status === '' ? 'mp-btn--primary' : 'mp-btn--default'"
      style="flex: 1"
      @click="status = ''"
    >
      正常
    </button>
    <button
      type="button"
      class="mp-btn mp-btn--sm"
      :class="status === 'warning' ? 'mp-btn--primary' : 'mp-btn--default'"
      style="flex: 1"
      @click="status = 'warning'"
    >
      warning
    </button>
    <button
      type="button"
      class="mp-btn mp-btn--sm"
      :class="status === 'error' ? 'mp-btn--primary' : 'mp-btn--default'"
      style="flex: 1"
      @click="status = 'error'"
    >
      error
    </button>
  </div>

  <h3 class="mp-sec">基础输入与清空</h3>
  <div class="mp-cell-group">
    <div class="mp-cell">
      <label :for="`${id}-nickname`">昵称</label>
      <input
        :id="`${id}-nickname`"
        ref="nicknameField"
        v-model="nickname"
        class="mp-field"
        placeholder="请输入昵称"
      />
      <button
        v-if="nickname"
        type="button"
        class="mp-icon-action"
        aria-label="清空昵称"
        @click="clearNickname"
      >
        <span class="m-icon-glyph m-icon-x" aria-hidden="true" />
      </button>
    </div>
    <div class="mp-cell">
      <label :for="`${id}-password`">密码</label>
      <input
        :id="`${id}-password`"
        v-model="password"
        class="mp-field"
        :type="showPassword ? 'text' : 'password'"
        placeholder="请输入密码"
        autocomplete="off"
      />
      <button
        type="button"
        class="mp-icon-action"
        :aria-label="showPassword ? '隐藏密码' : '显示密码'"
        @click="showPassword = !showPassword"
      >
        <span
          class="m-icon-glyph"
          :class="showPassword ? 'm-icon-eye-off' : 'm-icon-eye'"
          aria-hidden="true"
        />
      </button>
    </div>
  </div>
</template>
