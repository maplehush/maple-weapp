<script setup lang="ts">
import { ref } from 'vue';
const remark = ref(''),
  content = ref('');
function resize(e: Event) {
  const element = e.target as HTMLTextAreaElement;
  element.style.height = 'auto';
  element.style.height = Math.max(80, element.scrollHeight) + 'px';
}
</script>
<template>
  <h3 class="m-demo-section-title">基础与字数统计</h3>
  <div class="mp-card">
    <textarea
      v-model="remark"
      maxlength="200"
      placeholder="请输入反馈意见..."
      aria-label="反馈意见"
    />
    <p class="count">{{ remark.length }} / 200</p>
  </div>
  <h3 class="m-demo-section-title">自动增高与禁用</h3>
  <div class="mp-card">
    <textarea
      v-model="content"
      class="auto-height"
      rows="3"
      placeholder="输入多行自动增高"
      aria-label="自动增高文本"
      @input="resize"
    />
  </div>
  <div class="mp-card">
    <textarea value="当前内容不可编辑" disabled aria-label="禁用文本" />
  </div>
</template>
<style scoped>
textarea {
  display: block;
  box-sizing: border-box;
  min-height: 80px;
  width: 100%;
  padding: 0;
  background: transparent;
  resize: none;
  color: var(--m-text-primary);
  font-size: 13px;
  line-height: 22px;
}
.auto-height {
  overflow: hidden;
}
.count {
  text-align: right;
  font-size: 11px;
  color: var(--m-text-secondary);
  padding-top: 8px;
}
textarea:disabled {
  color: var(--m-disabled-text);
}
</style>
