<script setup lang="ts">
import { inject } from 'vue';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey);
</script>
<template>
  <h3 class="m-demo-section-title">基础空状态与操作按钮</h3>
  <div class="mp-card empty-card">
    <i class="m-icon-glyph m-icon-inbox" aria-hidden="true" />
    <strong>暂无数据</strong>
    <p>暂无相关数据</p>
    <button
      type="button"
      class="mp-btn mp-btn--primary mp-btn--sm"
      @click="toast?.('已重新加载示例')"
    >
      重新加载
    </button>
  </div>
</template>
<style scoped>
.empty-card {
  text-align: center;
  padding: 32px 16px;
}
.empty-card > i {
  display: block;
  font-size: 48px;
  color: var(--m-text-placeholder);
}
.empty-card p {
  margin: 18px 0;
  font-size: 13px;
  color: var(--m-text-secondary);
}
</style>

<style scoped>
.empty-card > strong {
  display: block;
  font-size: 16px;
  font-weight: 600;
  margin-top: 18px;
}
</style>
