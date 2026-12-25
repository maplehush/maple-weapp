<script setup lang="ts">
import { inject } from 'vue';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey);
const icons = ['house', 'search', 'heart', 'settings'];
</script>
<template>
  <h3 class="m-demo-section-title">基础用法</h3>
  <div class="mp-card icon-grid">
    <button
      v-for="name in icons"
      :key="name"
      type="button"
      class="icon-tile"
      :aria-label="'图标 ' + name"
      @click="toast?.(name)"
    >
      <span :class="['m-icon-glyph', 'm-icon-' + name]" aria-hidden="true" /><span
        class="icon-name"
        >{{ name }}</span
      >
    </button>
  </div>
  <h3 class="m-demo-section-title">尺寸与颜色</h3>
  <div class="mp-card icon-grid examples">
    <button
      type="button"
      class="icon-tile blue"
      aria-label="图标 star"
      @click="toast?.('star')"
    >
      <span class="m-icon-glyph m-icon-star" aria-hidden="true" /><span class="icon-name"
        >star</span
      ></button
    ><button
      type="button"
      class="icon-tile orange"
      aria-label="图标 sparkles"
      @click="toast?.('sparkles')"
    >
      <span class="m-icon-glyph m-icon-sparkles" aria-hidden="true" /><span
        class="icon-name"
        >sparkles</span
      ></button
    ><button
      type="button"
      class="icon-tile blue"
      aria-label="图标 loader-circle"
      @click="toast?.('loader-circle')"
    >
      <span class="m-icon-glyph m-icon-loader-circle mp-spin" aria-hidden="true" /><span
        class="icon-name"
        >loader-circle</span
      >
    </button>
  </div>
</template>
<style scoped>
.icon-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}
.icon-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px 0;
  border: 0;
  background: transparent;
  color: var(--m-text-primary);
}
.icon-tile .m-icon-glyph {
  font-size: 16px;
}
.icon-name {
  font-size: 10px;
  color: var(--m-text-secondary);
}
.examples {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.examples .m-icon-glyph {
  font-size: 24px;
}
.blue {
  color: var(--m-primary-color);
}
.orange {
  color: #fa541c;
}
</style>
