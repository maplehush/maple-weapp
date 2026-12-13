<script setup lang="ts">
import { computed, inject, ref } from 'vue';

import iconConfig from '../../../../../src/icon/icons.config.json';
import { demoToastKey } from '../context';

const toast = inject(demoToastKey);
const keyword = ref('');
const filteredIcons = computed(() => {
  const query = keyword.value.trim().toLowerCase();
  return iconConfig.icons.filter((name) => name.includes(query));
});

async function copyIcon(name: string) {
  try {
    await navigator.clipboard.writeText(name);
    toast?.(`已复制：${name}`, 'success');
  } catch {
    toast?.(`无法复制图标名称：${name}`, 'error');
  }
}
</script>

<template>
  <input v-model="keyword" class="icon-search" type="search" aria-label="搜索图标" placeholder="搜索 Lucide 图标" />
  <p v-if="!filteredIcons.length" class="icon-empty">没有匹配的图标。</p>
  <div v-else class="icon-grid">
    <button
      v-for="name in filteredIcons"
      :key="name"
      type="button"
      class="mp-card icon-tile"
      :title="name"
      :aria-label="`复制 ${name}`"
      @click="copyIcon(name)"
    >
      <span :class="['m-icon-glyph', `m-icon-${name}`]" aria-hidden="true" />
      <span class="icon-name">{{ name }}</span>
    </button>
  </div>
</template>

<style scoped>
.icon-search {
  width: 100%;
  height: 36px;
  padding: 0 10px;
  margin-bottom: 10px;
  border: 1px solid var(--m-border-level-2-color);
  border-radius: 8px;
  background: var(--m-bg-color-container);
  font-size: 13px;
}
.icon-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}
.icon-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 9px 4px;
}
.icon-tile:hover {
  border-color: var(--m-primary-color);
}
.icon-tile .m-icon-glyph {
  font-size: 20px;
}
.icon-name {
  max-width: 100%;
  overflow: hidden;
  color: var(--m-text-color-secondary);
  font-size: 10px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.icon-empty {
  padding: 20px 0;
  text-align: center;
  color: var(--m-text-color-secondary);
  font-size: 13px;
}
</style>
