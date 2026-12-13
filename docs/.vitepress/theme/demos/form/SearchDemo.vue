<script setup lang="ts">
import { computed, inject, ref } from 'vue';
import { demoToastKey } from '../context';

const toast = inject(demoToastKey);
const keyword = ref('');
const pool = ['京都秋日漫游', '霜降红枫 4K 壁纸', '川西雪山行记', '极简几何桌面好物', '流光粒子烟花'];
const list = computed(() => pool.filter((item) => item.toLowerCase().includes(keyword.value.trim().toLowerCase())));
</script>

<template>
  <h3 class="mp-sec">实时筛选</h3>
  <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 10px">
    <div
      style="
        flex: 1;
        min-width: 0;
        height: 34px;
        padding: 0 10px;
        border-radius: 99px;
        background: var(--m-bg-color-container);
        border: 1px solid var(--m-border-level-1-color);
        display: flex;
        align-items: center;
        gap: 6px;
      "
    >
      <span
        class="m-icon-glyph m-icon-search"
        aria-hidden="true"
        style="font-size: 14px; color: var(--m-text-color-placeholder)"
      />
      <input v-model="keyword" class="mp-field" type="search" aria-label="搜索馆藏" placeholder="搜索馆藏关键词…" />
    </div>
    <button
      type="button"
      style="font-size: 12.5px; font-weight: 600; color: var(--m-primary-color); cursor: pointer"
      @click="keyword = ''"
    >
      取消
    </button>
  </div>
  <div class="mp-cell-group">
    <button
      v-for="item in list"
      :key="item"
      type="button"
      class="mp-cell is-clickable"
      @click="toast?.(`选中：${item}`)"
    >
      <span>{{ item }}</span>
      <span
        class="m-icon-glyph m-icon-chevron-right"
        aria-hidden="true"
        style="color: var(--m-text-color-placeholder)"
      />
    </button>
    <div
      v-if="!list.length"
      style="padding: 18px; text-align: center; font-size: 12px; color: var(--m-text-color-placeholder)"
    >
      未找到匹配项
    </div>
  </div>
</template>
