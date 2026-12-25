<script setup lang="ts">
import { inject } from 'vue';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey);
</script>
<template>
  <h3 class="m-demo-section-title">成功与异常结果</h3>
  <div class="mp-card result-card">
    <div class="result-icon">
      <i class="m-icon-glyph m-icon-circle-check" aria-hidden="true" />
    </div>
    <h4>提交成功</h4>
    <p>我们将在 1 个工作日内完成审核并通知您。</p>
    <button
      type="button"
      class="mp-btn mp-btn--primary mp-btn--sm"
      @click="toast?.('返回首页')"
    >
      返回首页
    </button>
  </div>
</template>
<style scoped>
.result-card {
  text-align: center;
  padding: 32px 16px;
}
.result-icon {
  display: grid;
  place-items: center;
  margin: auto;
  width: 64px;
  height: 64px;
  border-radius: 18px;
  background: rgb(var(--m-success-rgb) / 12%);
  color: var(--m-success-color);
  font-size: 34px;
}
.result-card h4 {
  font-size: 18px;
  font-weight: 600;
  margin-top: 20px;
}
.result-card p {
  font-size: 12px;
  color: var(--m-text-secondary);
  margin: 14px 0 20px;
  line-height: 1.6;
}
</style>
