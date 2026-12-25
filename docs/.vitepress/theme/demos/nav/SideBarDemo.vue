<script setup lang="ts">
import { ref } from 'vue';
const active = ref(0);
const categories = ['推荐', '数码', '家居', '已售罄'];
</script>
<template>
  <h3 class="m-demo-section-title">基础用法</h3>
  <div class="sidebar-demo">
    <div
      class="sidebar-menu"
      role="tablist"
      aria-label="商品分类"
      aria-orientation="vertical"
    >
      <button
        v-for="(label, index) in categories"
        :key="label"
        type="button"
        role="tab"
        :aria-selected="active === index"
        :disabled="index === 3"
        @click="active = index"
      >
        {{ label }}<small v-if="index === 1">5</small>
      </button>
    </div>
    <div class="sidebar-content" role="status">
      <strong>{{ categories[active] }}</strong>
      <div v-for="n in 3" :key="n" class="category-card">
        {{ categories[active] }}商品 {{ n }}
      </div>
    </div>
  </div>
</template>
<style scoped>
.sidebar-demo {
  display: flex;
  min-height: 280px;
  border-radius: 12px;
  overflow: hidden;
  background: var(--m-bg-container);
}
.sidebar-menu {
  width: 90px;
  flex: none;
  background: var(--m-fill-color-1);
}
.sidebar-menu button {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 100%;
  padding: 20px 4px;
  font-size: 13px;
  color: var(--m-text-secondary);
}
.sidebar-menu button[aria-selected='true'] {
  background: var(--m-bg-container);
  color: var(--m-primary-color);
  font-weight: 600;
}
.sidebar-menu button[aria-selected='true']:before {
  position: absolute;
  content: '';
  left: 0;
  top: 20px;
  bottom: 20px;
  width: 3px;
  background: var(--m-primary-color);
  border-radius: 9px;
}
.sidebar-menu button:disabled {
  opacity: 0.4;
}
.sidebar-menu small {
  background: var(--m-danger-color);
  color: #fff;
  border-radius: 99px;
  font-size: 9px;
  padding: 0 4px;
}
.sidebar-content {
  padding: 20px 12px;
  flex: 1;
  min-width: 0;
  font-size: 13px;
}
.category-card {
  padding: 16px 8px;
  margin-top: 12px;
  border-radius: 8px;
  background: var(--m-fill-color-1);
}
</style>
