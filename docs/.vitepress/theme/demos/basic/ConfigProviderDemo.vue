<script setup lang="ts">
import { computed, inject, onBeforeUnmount, ref } from 'vue';
import { demoToastKey, demoScreenKey, demoOverlayKey } from '../context';
const toast = inject(demoToastKey),
  screen = inject(demoScreenKey),
  overlay = inject(demoOverlayKey);
const localDark = ref(false),
  brand = ref('#1677ff'),
  opened = ref(false);
const colors = [
  { hex: '#1677ff', rgb: '22 119 255', label: '默认蓝' },
  { hex: '#fa541c', rgb: '250 84 28', label: '活力橙' },
  { hex: '#10b981', rgb: '16 185 129', label: '翡翠绿' },
];
const brandStyle = computed(() => ({
  '--m-primary-color': brand.value,
  '--m-primary-rgb': colors.find((color) => color.hex === brand.value)!.rgb,
}));
function setOpen(value: boolean) {
  opened.value = value;
  if (overlay) overlay.value = value;
}
onBeforeUnmount(() => {
  if (overlay) overlay.value = false;
});
</script>
<template>
  <h3 class="m-demo-section-title">浅色与深色主题</h3>
  <label class="mp-cell"
    ><span>深色主题</span><DemoSwitch v-model="localDark" aria-label="深色主题"
  /></label>
  <div class="theme-scope" :class="localDark ? 'm-theme-dark' : 'm-theme-light'">
    <div class="mp-card">
      <p class="theme-description">{{ localDark ? '深色' : '浅色' }}主题下的按钮与文本</p>
      <button type="button" class="mp-btn mp-btn--primary" @click="toast?.('主题按钮')">
        主题按钮
      </button>
    </div>
  </div>
  <h3 class="m-demo-section-title">自定义品牌色</h3>
  <div class="brand-options" role="group" aria-label="选择品牌色">
    <button
      v-for="color in colors"
      :key="color.hex"
      type="button"
      :aria-label="color.label"
      :aria-pressed="brand === color.hex"
      :style="{ background: color.hex }"
      @click="brand = color.hex"
    >
      <span v-if="brand === color.hex" aria-hidden="true">✓</span>
    </button>
  </div>
  <div class="mp-card brand-card" :style="brandStyle">
    <button type="button" class="mp-btn mp-btn--primary" @click="toast?.('自定义主题色')">
      自定义主题色</button
    ><span class="brand-tag">主题标签</span
    ><button type="button" class="brand-link" @click="setOpen(true)">查看弹层主题</button>
  </div>
  <Teleport v-if="screen && opened" :to="screen"
    ><div
      class="provider-overlay"
      :class="localDark ? 'm-theme-dark' : 'm-theme-light'"
      :style="brandStyle"
      @click.self="setOpen(false)"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="主题穿透演示"
        class="provider-dialog"
      >
        <p>弹层沿用当前主题与品牌色。</p>
        <button type="button" class="mp-btn mp-btn--primary" @click="setOpen(false)">
          关闭弹层
        </button>
      </div>
    </div></Teleport
  >
</template>
<style scoped>
.theme-scope {
  border-radius: 12px;
  overflow: hidden;
}
.theme-scope .mp-card {
  margin: 0;
  background: var(--m-bg-container);
  color: var(--m-text-primary);
}
.theme-description {
  margin-bottom: 14px;
  font-size: 13px;
  color: var(--m-text-primary);
}
.brand-options {
  display: flex;
  gap: 14px;
  margin: 12px 0;
}
.brand-options button {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  color: white;
  display: grid;
  place-items: center;
}
.brand-options button[aria-pressed='true'] {
  box-shadow:
    0 0 0 2px var(--m-bg-container),
    0 0 0 3px var(--m-text-secondary);
}
.brand-card {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}
.brand-tag {
  padding: 4px 10px;
  border-radius: 6px;
  background: rgb(var(--m-primary-rgb) / 10%);
  color: var(--m-primary-color);
  font-size: 12px;
}
.brand-link {
  width: 100%;
  text-align: left;
  font-size: 12px;
  color: var(--m-primary-color);
}
.provider-overlay {
  position: absolute;
  inset: 0;
  z-index: 100;
  background: #0006;
  display: flex;
  align-items: flex-end;
}
.provider-dialog {
  width: 100%;
  padding: 24px;
  background: var(--m-bg-container);
  color: var(--m-text-primary);
  border-radius: 16px 16px 0 0;
}
.provider-dialog p {
  margin-bottom: 14px;
}
</style>
