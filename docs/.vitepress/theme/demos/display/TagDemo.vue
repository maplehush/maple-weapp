<script setup lang="ts">
import { ref } from 'vue';

const variant = ref<'outlined' | 'filled' | 'solid'>('outlined');
const presets = [
  { name: 'blue', c: '#1677ff', bg: '#e6f4ff', bd: '#91caff' },
  { name: 'cyan', c: '#0891b2', bg: '#ecfeff', bd: '#67e8f9' },
  { name: 'green', c: '#00a870', bg: '#e8fbf3', bd: '#7ce6be' },
  { name: 'orange', c: '#fa541c', bg: '#fff2e8', bd: '#ffbb96' },
  { name: 'red', c: '#e11d48', bg: '#fff1f2', bd: '#fda4af' },
  { name: 'purple', c: '#722ed1', bg: '#f9f0ff', bd: '#d3adf7' },
  { name: 'magenta', c: '#eb2f96', bg: '#fff0f6', bd: '#ffadd2' },
];
</script>

<template>
  <div class="mp-sec"><span class="num">01</span> 切换形态 (variant)</div>
  <div style="display: flex; gap: 6px; margin-bottom: 12px">
    <button
      v-for="v in ['outlined', 'filled', 'solid'] as const"
      :key="v"
      type="button"
      class="mp-btn mp-btn--sm"
      :class="variant === v ? 'mp-btn--primary' : 'mp-btn--default'"
      :aria-pressed="variant === v"
      style="flex: 1"
      @click="variant = v"
    >
      {{ v }}
    </button>
  </div>

  <div class="mp-sec"><span class="num">02</span> 7 组精选预设色</div>
  <div style="display: flex; flex-wrap: wrap; gap: 8px">
    <span
      v-for="p in presets"
      :key="p.name"
      class="mp-tag"
      :style="{
        color: variant === 'solid' ? '#fff' : `var(--m-preset-${p.name})`,
        background: `var(--m-preset-${p.name}${variant === 'solid' ? '' : '-bg'})`,
        border: `1px solid ${variant === 'filled' ? 'transparent' : `var(--m-preset-${p.name}${variant === 'solid' ? '' : '-border'})`}`,
      }"
    >
      {{ p.name }}
    </span>
  </div>
</template>
