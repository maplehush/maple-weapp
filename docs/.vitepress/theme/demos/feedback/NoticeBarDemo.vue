<script setup lang="ts">
import { inject, ref } from 'vue';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey);
const closed = ref(false);
const messages = [
  { theme: 'info', text: 'maple-weapp 基于纯原生 TS + Sass，零运行时依赖。' },
  { theme: 'warning', text: '当前处于本地开发模式，可关闭本条通知。' },
  { theme: 'danger', text: '网络连接已断开，请检查网络设置后重试。' },
  { theme: 'success', text: '内容已加载，可以继续操作。' },
];
</script>
<template>
  <h3 class="mp-sec">语义色阶</h3>
  <template v-for="message in messages" :key="message.theme">
    <div
      v-if="message.theme !== 'warning' || !closed"
      class="notice"
      :class="message.theme"
    >
      <span
        class="m-icon-glyph"
        :class="message.theme === 'danger' ? 'm-icon-wifi-off' : 'm-icon-info'"
        aria-hidden="true"
      />
      <span>{{ message.text }}</span>
      <button
        v-if="message.theme === 'warning'"
        type="button"
        aria-label="关闭通告"
        @click="closed = true"
      >
        <span class="m-icon-glyph m-icon-x" aria-hidden="true" />
      </button>
    </div>
  </template>
  <h3 class="mp-sec">跳转与多行折行</h3>
  <button
    class="notice info notice-link"
    type="button"
    @click="toast?.('已触发通告栏操作')"
  >
    查看组件设计与交互说明
    <span class="m-icon-glyph m-icon-chevron-right" aria-hidden="true" />
  </button>
  <div class="notice warning">较长的通告会自动折行，便于完整阅读提示内容。</div>
</template>
<style scoped>
.notice {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 12px;
  border: 1px solid transparent;
  border-radius: 8px;
  margin-bottom: 10px;
  font-size: 12px;
  line-height: 1.5;
}
.notice > span:not(.m-icon-glyph) {
  flex: 1;
}
.notice-link {
  width: 100%;
  justify-content: space-between;
  text-align: left;
}
.info {
  color: var(--m-primary-color);
  background: var(--m-primary-color-light);
  border-color: var(--m-primary-color-border);
}
.warning {
  color: var(--m-warning-color);
  background: var(--m-warning-bg);
  border-color: var(--m-warning-border);
}
.danger {
  color: var(--m-danger-color);
  background: var(--m-danger-bg);
  border-color: var(--m-danger-border);
}
.success {
  color: var(--m-success-color);
  background: var(--m-success-bg);
  border-color: var(--m-success-border);
}
</style>
