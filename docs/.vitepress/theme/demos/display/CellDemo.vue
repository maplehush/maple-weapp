<script setup lang="ts">
import { inject, ref } from 'vue';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey),
  notifications = ref(true);
</script>
<template>
  <h3 class="m-demo-section-title">基础与箭头跳转</h3>
  <div class="mp-cell-group">
    <div class="mp-cell"><span>单元格</span><span class="value">内容</span></div>
    <button
      type="button"
      class="mp-cell is-clickable"
      @click="toast?.('点击带说明与箭头')"
    >
      <span>带说明与箭头<small>辅助说明文案</small></span
      ><i class="m-icon-glyph m-icon-chevron-right" aria-hidden="true" />
    </button>
  </div>
  <h3 class="m-demo-section-title">左侧图标与自定义插槽</h3>
  <div class="mp-cell-group">
    <button type="button" class="mp-cell is-clickable" @click="toast?.('账号安全')">
      <span class="icon-label"
        ><i class="m-icon-glyph m-icon-shield-check" aria-hidden="true" />账号安全</span
      ><i class="m-icon-glyph m-icon-chevron-right" aria-hidden="true" /></button
    ><label class="mp-cell"
      ><span>消息提醒</span><DemoSwitch v-model="notifications" aria-label="消息提醒"
    /></label>
  </div>
</template>
<style scoped>
.mp-cell {
  font-size: 13px;
}
.value,
small {
  color: var(--m-text-secondary);
}
small {
  display: block;
  font-size: 11px;
  margin-top: 5px;
}
.icon-label {
  display: flex;
  align-items: center;
  gap: 8px;
}
.icon-label i {
  color: var(--m-primary-color);
}
</style>
