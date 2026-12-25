<script setup lang="ts">
import { inject, onBeforeUnmount, ref } from 'vue';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey);
const loading = ref(false);
const colors = [
  { id: 'primary', label: '主按钮' },
  { id: 'default', label: '默认按钮' },
  { id: 'danger', label: '危险按钮' },
];
const variants = [
  { id: 'solid', label: '实心按钮' },
  { id: 'outlined', label: '描边按钮' },
  { id: 'dashed', label: '虚线按钮' },
  { id: 'filled', label: '浅底按钮' },
  { id: 'text', label: '文字按钮' },
];
const sizes = [
  { id: 'sm', label: '小号' },
  { id: 'md', label: '中号' },
  { id: 'lg', label: '大号' },
];
let timer: ReturnType<typeof setTimeout> | undefined;
function triggerLoading() {
  if (loading.value) return;
  loading.value = true;
  timer = setTimeout(() => {
    loading.value = false;
    toast?.('加载完成', 'success');
  }, 2000);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>
<template>
  <section id="demo-basic" data-demo="basic">
    <h3 class="m-demo-section-title">基础类型</h3>
    <div class="button-grid">
      <button
        v-for="color in colors"
        :key="color.id"
        type="button"
        class="mp-btn"
        :class="`mp-btn--${color.id}`"
        @click="toast?.(`点击${color.label}`)"
      >
        {{ color.label }}
      </button>
    </div>
  </section>
  <section id="demo-variants" data-demo="variants">
    <h3 class="m-demo-section-title">按钮形态</h3>
    <div class="button-grid">
      <button
        v-for="variant in variants"
        :key="variant.id"
        type="button"
        class="mp-btn mp-btn--primary"
        :class="`mp-btn--${variant.id}`"
        @click="toast?.(`点击${variant.label}`)"
      >
        {{ variant.label }}
      </button>
    </div>
  </section>
  <section id="demo-sizes" data-demo="sizes">
    <h3 class="m-demo-section-title">尺寸与形状</h3>
    <div class="button-grid size-grid">
      <button
        v-for="size in sizes"
        :key="size.id"
        type="button"
        class="mp-btn mp-btn--primary"
        :class="`mp-btn--${size.id}`"
        @click="toast?.(`点击${size.label}`)"
      >
        {{ size.label }}
      </button>
    </div>
    <button
      type="button"
      class="mp-btn mp-btn--primary mp-btn--round mp-btn--block"
      @click="toast?.('通栏胶囊按钮')"
    >
      通栏胶囊按钮
    </button>
  </section>
  <section id="demo-loading" data-demo="loading">
    <h3 class="m-demo-section-title">禁用与加载状态</h3>
    <div class="button-grid state-grid">
      <button type="button" class="mp-btn mp-btn--primary" disabled>禁用态</button>
      <button type="button" class="mp-btn mp-btn--primary mp-btn--outlined" disabled>
        描边禁用
      </button>
      <button
        type="button"
        class="mp-btn mp-btn--primary"
        :disabled="loading"
        :aria-busy="loading"
        @click="triggerLoading"
      >
        <span
          v-if="loading"
          class="m-icon-glyph m-icon-loader-circle mp-spin"
          aria-hidden="true"
        />{{ loading ? '加载中' : '点击加载' }}
      </button>
    </div>
  </section>
</template>
<style scoped>
.button-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.button-grid .mp-btn {
  min-width: 0;
  padding-inline: 8px;
  white-space: nowrap;
}
.size-grid {
  align-items: end;
  margin-bottom: 8px;
}
.size-grid .mp-btn {
  justify-self: start;
}
.state-grid .mp-btn:disabled:not([aria-busy='true']) {
  background: var(--m-disabled-bg);
  color: var(--m-disabled-text);
  border-color: var(--m-disabled-border);
  opacity: 1;
}
.state-grid .mp-btn--outlined:disabled {
  background: transparent;
}
.state-grid .mp-btn[aria-busy='true'] {
  opacity: 1;
  cursor: wait;
}
</style>
