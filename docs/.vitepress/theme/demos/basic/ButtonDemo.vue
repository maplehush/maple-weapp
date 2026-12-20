<script setup lang="ts">
import { inject, onUnmounted, ref } from 'vue';

import { demoToastKey } from '../context';

const toast = inject(demoToastKey);
const loading = ref(false);
const colors = [
  { id: 'primary', label: '主按钮' },
  { id: 'default', label: '默认' },
  { id: 'danger', label: '危险' },
];
const variants = [
  { id: 'solid', label: '' },
  { id: 'outlined', label: '描边' },
  { id: 'dashed', label: '虚线' },
  { id: 'filled', label: '浅底' },
  { id: 'text', label: '文字' },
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
  }, 1500);
}
onUnmounted(() => clearTimeout(timer));
</script>

<template>
  <section id="demo-variants" data-demo="variants">
  <h3 class="mp-sec">
    5 种正交变体（solid / outlined / dashed / filled / text）
  </h3>
  <div class="demo-grid">
    <template v-for="variant in variants" :key="variant.id">
      <button
        v-for="color in colors"
        :key="color.id"
        type="button"
        class="mp-btn"
        :class="[`mp-btn--${color.id}`, `mp-btn--${variant.id}`]"
        :aria-label="[color.label, variant.label].filter(Boolean).join(' ')"
        @click="toast?.(`点击${color.label}${variant.label}`)"
      >
        {{ variant.label || color.label }}
      </button>
    </template>
  </div>

  </section>
  <section id="demo-sizes" data-demo="sizes">
  <h3 class="mp-sec">尺寸与形状</h3>
  <div class="demo-grid size-grid">
    <button
      v-for="size in sizes"
      :key="size.id"
      type="button"
      class="mp-btn mp-btn--primary mp-btn--round"
      :class="`mp-btn--${size.id}`"
      @click="toast?.(`点击${size.label}按钮`)"
    >
      {{ size.label }}
    </button>
  </div>
  <button
    type="button"
    class="mp-btn mp-btn--primary mp-btn--round mp-btn--block"
    @click="toast?.('通栏胶囊按钮')"
  >
    <span class="m-icon-glyph m-icon-sparkles" aria-hidden="true" />
    通栏胶囊按钮
  </button>

  </section>
  <section id="demo-loading" data-demo="loading">
  <h3 class="mp-sec">禁用与加载态</h3>
  <div class="demo-grid state-grid">
    <button type="button" class="mp-btn mp-btn--primary" disabled>
      禁用态
    </button>
    <button
      type="button"
      class="mp-btn mp-btn--primary"
      :disabled="loading"
      @click="triggerLoading"
    >
      <span
        v-if="loading"
        class="m-icon-glyph m-icon-loader-circle mp-spin"
        aria-hidden="true"
      />
      {{ loading ? '加载中…' : '点击体验加载' }}
    </button>
  </div>
  </section>
</template>

<style scoped>
.demo-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  align-items: center;
}
.size-grid {
  margin-bottom: 8px;
}
.state-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
</style>
