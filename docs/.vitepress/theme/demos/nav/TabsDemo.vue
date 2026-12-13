<script setup lang="ts">
import { ref } from 'vue';
const items = ['全部', '精选壁纸', '旅行足迹', '日常光影'];
const active = ref(0);
</script>

<template>
  <div class="mp-sec">胶囊风格</div>
  <div style="display: flex; gap: 8px; overflow-x: auto; padding: 2px; margin-bottom: 14px">
    <button
      v-for="(t, i) in items"
      :key="t"
      type="button"
      class="mp-btn mp-btn--sm mp-btn--round"
      style="flex: none"
      :class="active === i ? 'mp-btn--primary' : 'mp-btn--default'"
      :aria-pressed="active === i"
      @click="active = i"
    >
      {{ t }}
    </button>
  </div>

  <div class="mp-sec">下划线样式对照</div>
  <div
    style="
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      border-bottom: 1px solid var(--m-border-level-1-color);
      margin-bottom: 12px;
    "
  >
    <button
      v-for="(t, i) in items"
      :key="t"
      type="button"
      style="padding: 7px 2px; font-size: 12.5px; cursor: pointer"
      :style="{
        color: active === i ? 'var(--m-primary-color)' : 'var(--m-text-color-secondary)',
        borderBottom: active === i ? '2px solid var(--m-primary-color)' : '2px solid transparent',
        fontWeight: active === i ? 700 : 500,
      }"
      :aria-pressed="active === i"
      @click="active = i"
    >
      {{ t }}
    </button>
  </div>
  <div class="mp-card" role="status" style="font-size: 12.5px; color: var(--m-text-color-secondary)">
    当前面板：<strong style="color: var(--m-text-color-primary)">{{ items[active] }}</strong>
  </div>
</template>
