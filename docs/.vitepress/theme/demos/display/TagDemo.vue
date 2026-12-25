<script setup lang="ts">
import { ref } from 'vue';
const visible = ref([true, true]);
const tags = [
  { text: '浅底标签', kind: 'filled', color: 'primary' },
  { text: '实心标签', kind: 'solid', color: 'primary' },
  { text: '描边标签', kind: 'outlined', color: 'primary' },
  { text: '成功', kind: 'filled', color: 'success' },
  { text: '警告', kind: 'filled', color: 'warning' },
  { text: '危险', kind: 'filled', color: 'danger' },
];
</script>
<template>
  <h3 class="m-demo-section-title">语义色与形态</h3>
  <div class="mp-card mp-wrap-row">
    <span
      v-for="tag in tags"
      :key="tag.text"
      class="tag"
      :class="[tag.kind, tag.color]"
      >{{ tag.text }}</span
    >
  </div>
  <h3 class="m-demo-section-title">可关闭标签</h3>
  <div class="mp-card mp-wrap-row">
    <span
      v-for="(shown, index) in visible"
      v-show="shown"
      :key="index"
      class="tag filled primary"
      >可关闭标签 {{ index + 1
      }}<button
        type="button"
        :aria-label="'关闭标签 ' + (index + 1)"
        @click="visible[index] = false"
      >
        ×
      </button></span
    ><button type="button" class="reset" @click="visible = [true, true]">重置</button>
  </div>
</template>
<style scoped>
.tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 5px;
  border: 1px solid transparent;
  font-size: 11px;
}
.primary {
  --tag-color: var(--m-primary-color);
  --tag-bg: var(--m-primary-color-light);
}
.success {
  --tag-color: var(--m-success-color);
  --tag-bg: rgb(var(--m-success-rgb)/12%);
}
.warning {
  --tag-color: var(--m-warning-color);
  --tag-bg: rgb(var(--m-warning-rgb)/12%);
}
.danger {
  --tag-color: var(--m-danger-color);
  --tag-bg: rgb(var(--m-danger-rgb)/12%);
}
.filled {
  color: var(--tag-color);
  background: var(--tag-bg);
}
.solid {
  color: #fff;
  background: var(--tag-color);
}
.outlined {
  color: var(--tag-color);
  border-color: var(--tag-color);
}
.tag button {
  font-size: 14px;
}
.reset {
  font-size: 11px;
  color: var(--m-primary-color);
}
</style>
