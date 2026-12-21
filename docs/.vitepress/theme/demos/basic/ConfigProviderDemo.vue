<script setup lang="ts">
import { inject, ref, onBeforeUnmount } from 'vue';

import { demoToastKey, demoScreenKey, demoOverlayKey } from '../context';

const toast = inject(demoToastKey);
const localDark = ref(false), purple = ref(false), opened = ref(false);
const screen = inject(demoScreenKey), overlay = inject(demoOverlayKey);
function setOpen(value: boolean) { opened.value = value; if (overlay) overlay.value = value; }
onBeforeUnmount(() => { if (overlay) overlay.value = false; });
</script>

<template>
  <h3 class="mp-sec">局部主题作用域</h3>
  <div class="mp-card" :class="localDark ? 'm-theme-dark' : 'm-theme-light'" :style="purple ? {'--m-primary-color': '#7c3aed'} : {}">
    <div class="scope-controls">
      <span>{{ localDark ? '局部深色' : '局部浅色' }}</span>
      <button
        type="button"
        class="mp-btn mp-btn--default mp-btn--sm"
        :aria-pressed="localDark"
        @click="localDark = !localDark"
      >
        {{ localDark ? '切回浅色' : '切换深色' }}
      </button>
    </div>
    <button type="button" class="mp-btn mp-btn--primary mp-btn--block" @click="toast?.('作用域内主按钮点击')">
      作用域内主按钮
    </button>
    <button class="mp-btn mp-btn--default" @click="purple = !purple">{{ purple ? '恢复主题色' : '覆写主题色为紫色' }}</button>
    <button class="mp-btn mp-btn--default" @click="setOpen(true)">查看弹层主题</button>
  </div>
  <Teleport v-if="screen && opened" :to="screen">
    <div class="provider-overlay" :class="localDark ? 'm-theme-dark' : 'm-theme-light'" :style="purple ? {'--m-primary-color': '#7c3aed'} : {}" @click.self="setOpen(false)">
      <div role="dialog" aria-modal="true" aria-label="主题穿透演示" class="provider-dialog">
        <p>弹层沿用当前深浅色与覆写的主题色。</p>
        <button class="mp-btn mp-btn--primary" @click="setOpen(false)">关闭弹层</button>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.scope-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 13px;
  color: var(--m-text-primary);
}
.provider-overlay { position:absolute; inset:0; z-index:100; background:#0006; display:flex; align-items:flex-end; }
.provider-dialog { width:100%; padding:24px; background:var(--m-bg-container); color:var(--m-text-primary); border-radius:16px 16px 0 0; }
</style>
