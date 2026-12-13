<script setup lang="ts">
import { ref } from 'vue';
const tabs = [
  { id: 'gallery', label: '画廊', icon: 'layout-grid' },
  { id: 'toolbox', label: '百宝箱', icon: 'briefcase', badge: 'NEW' },
  { id: 'lab', label: '万花筒', icon: 'sparkles' },
  { id: 'profile', label: '我的', icon: 'user', badge: '3' },
];
const active = ref('gallery');
</script>

<template>
  <div class="mp-sec">点击切换底部标签</div>
  <div
    class="mp-card"
    role="status"
    style="text-align: center; margin-bottom: 14px; font-weight: 700; color: var(--m-primary-color)"
  >
    当前选中：{{ tabs.find((t) => t.id === active)?.label }}
  </div>
  <div
    class="mp-card"
    style="display: grid; grid-template-columns: repeat(4, 1fr); padding: 8px 4px; border-radius: 16px"
  >
    <button
      v-for="t in tabs"
      :key="t.id"
      type="button"
      style="position: relative; display: flex; flex-direction: column; align-items: center; gap: 3px; cursor: pointer"
      :style="{
        color: active === t.id ? 'var(--m-primary-color)' : 'var(--m-text-color-secondary)',
      }"
      :aria-pressed="active === t.id"
      @click="active = t.id"
    >
      <span
        v-if="t.badge"
        style="
          position: absolute;
          top: -2px;
          right: 0;
          font-size: 9px;
          padding: 1px 4px;
          border-radius: 99px;
          background: #ef4444;
          color: #fff;
          font-weight: 700;
        "
        >{{ t.badge }}</span
      >
      <span :class="`m-icon-glyph m-icon-${t.icon}`" style="font-size: 18px" aria-hidden="true" />
      <span style="font-size: 10.5px">{{ t.label }}</span>
    </button>
  </div>
</template>
