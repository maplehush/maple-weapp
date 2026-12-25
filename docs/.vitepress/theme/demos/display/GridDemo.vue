<script setup lang="ts">
import { inject } from 'vue';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey);
const items = [
  { icon: 'house', text: '首页' },
  { icon: 'search', text: '搜索' },
  { icon: 'bell', text: '消息' },
  { icon: 'settings', text: '设置' },
];
</script>
<template>
  <h3 class="m-demo-section-title">四列功能宫格</h3>
  <div class="mp-card grid-demo">
    <button
      v-for="(item, index) in items"
      :key="item.text"
      type="button"
      @click="toast?.(item.text)"
    >
      <span class="grid-icon"
        ><i :class="['m-icon-glyph', 'm-icon-' + item.icon]" aria-hidden="true" /><small
          v-if="index === 2"
          >3</small
        ></span
      ><span>{{ item.text }}</span>
    </button>
  </div>
</template>
<style scoped>
.grid-demo {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  padding: 20px 8px;
}
.grid-demo button {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  font-size: 12px;
}
.grid-icon {
  position: relative;
  color: var(--m-primary-color);
  font-size: 24px;
}
.grid-icon small {
  position: absolute;
  right: -8px;
  top: -7px;
  font-size: 9px;
  line-height: 14px;
  min-width: 14px;
  border-radius: 99px;
  background: var(--m-danger-color);
  color: #fff;
  text-align: center;
}
</style>
