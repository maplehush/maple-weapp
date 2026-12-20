<script setup lang="ts">
import { inject } from "vue";
import { demoToastKey } from "../context";
const toast = inject(demoToastKey);
</script>
<template>
  <h3 class="mp-sec">语义主题</h3>
  <div class="mp-wrap-row">
    <button
      v-for="theme in ['primary', 'default', 'success', 'warning', 'danger']"
      :key="theme"
      type="button"
      class="link"
      :class="theme"
      @click="toast?.('点击链接：' + theme)"
    >
      {{ theme }}
    </button>
  </div>
  <h3 class="mp-sec">尺寸与下划线</h3>
  <div class="mp-wrap-row">
    <button
      v-for="size in ['small', 'medium', 'large']"
      :key="size"
      type="button"
      class="link primary"
      :class="size"
      @click="toast?.('点击：' + size)"
    >
      {{ size }}
    </button>
  </div>
  <h3 class="mp-sec">图标与禁用</h3>
  <button
    type="button"
    class="link primary underline"
    @click="toast?.('小程序端支持原生路由跳转')"
  >
    <i class="m-icon-glyph m-icon-link" />查看文档<i
      class="m-icon-glyph m-icon-external-link"
    /></button
  ><button type="button" class="link" disabled>禁用链接</button>
</template>
<style scoped>
.link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  margin: 8px 4px;
}
.primary {
  color: var(--m-primary-color);
}
.default {
  color: var(--m-text-primary);
}
.success {
  color: var(--m-success-color);
}
.warning {
  color: var(--m-warning-color);
}
.danger {
  color: var(--m-danger-color);
}
.small {
  font-size: 12px;
}
.large {
  font-size: 16px;
}
.underline {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.link:disabled {
  color: var(--m-disabled-text);
}
</style>
