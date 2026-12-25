<script setup lang="ts">
import { inject, ref } from 'vue';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey),
  keyword = ref(''),
  roundKeyword = ref('');
</script>
<template>
  <h3 class="m-demo-section-title">基础搜索</h3>
  <form class="search-row" @submit.prevent="toast?.('搜索：' + (keyword || '全部组件'))">
    <label class="search-field"
      ><i class="m-icon-glyph m-icon-search" aria-hidden="true" /><input
        v-model="keyword"
        type="search"
        placeholder="搜索组件或文档"
        aria-label="搜索组件或文档"
      /><button v-if="keyword" type="button" aria-label="清除搜索" @click="keyword = ''">
        ×
      </button></label
    >
  </form>
  <h3 class="m-demo-section-title">胶囊形状与右侧操作</h3>
  <form class="search-row" @submit.prevent="toast?.('搜索：' + roundKeyword)">
    <label class="search-field round"
      ><i class="m-icon-glyph m-icon-search" aria-hidden="true" /><input
        v-model="roundKeyword"
        type="search"
        placeholder="请输入关键词"
        aria-label="胶囊搜索"
      /><button
        v-if="roundKeyword"
        type="button"
        aria-label="清除胶囊搜索"
        @click="roundKeyword = ''"
      >
        ×
      </button></label
    ><button
      type="button"
      class="cancel"
      @click="
        roundKeyword = '';
        toast?.('已取消搜索');
      "
    >
      取消
    </button>
  </form>
</template>
<style scoped>
.search-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 12px;
  background: var(--m-bg-container);
}
.search-field {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
  padding: 10px;
  border-radius: 8px;
  background: var(--m-fill-color-1);
}
.search-field.round {
  border-radius: 99px;
}
input {
  flex: 1;
  min-width: 0;
  width: 0;
  background: transparent;
  font-size: 12px;
  color: var(--m-text-primary);
}
input::-webkit-search-cancel-button {
  display: none;
}
.m-icon-glyph {
  font-size: 15px;
  color: var(--m-text-secondary);
}
.cancel {
  flex: none;
  font-size: 13px;
  color: var(--m-primary-color);
}
</style>
