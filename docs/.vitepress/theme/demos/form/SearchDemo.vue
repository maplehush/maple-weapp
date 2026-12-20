<script setup lang="ts">
import { computed, inject, ref } from 'vue';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey);
const keyword = ref('');
const field = ref<HTMLInputElement>();
function cancel() {
  keyword.value = '';
  field.value?.blur();
  focused.value = false;
}
const focused = ref(false);
const trigger = ref('input');
const shape = ref('round');
const pool = [
  'Button 按钮',
  'Form 表单',
  'Input 输入框',
  'Search 搜索框',
  'Radio 单选框',
];
const list = computed(() =>
  pool.filter((item) =>
    item.toLowerCase().includes(keyword.value.trim().toLowerCase()),
  ),
);
const showAction = computed(
  () =>
    trigger.value === 'always' ||
    (trigger.value === 'focus' && (focused.value || Boolean(keyword.value))) ||
    (trigger.value === 'input' && Boolean(keyword.value)),
);
</script>
<template>
  <h3 class="mp-sec">取消动作触发方式</h3>
  <div class="mp-wrap-row">
    <button
      v-for="item in ['input', 'focus', 'always', 'never']"
      :key="item"
      type="button"
      class="mp-btn mp-btn--sm"
      :class="trigger === item ? 'mp-btn--primary' : 'mp-btn--default'"
      :aria-pressed="trigger === item"
      @click="trigger = item"
    >
      {{ item }}
    </button>
  </div>
  <h3 class="mp-sec">搜索框协同伸缩</h3>
  <button
    class="mp-btn mp-btn--default mp-btn--sm"
    type="button"
    @click="shape = shape === 'round' ? 'square' : 'round'"
  >
    切换搜索框形状
  </button>
  <div class="search-demo">
    <div class="search-box" :class="shape">
      <span class="m-icon-glyph m-icon-search" aria-hidden="true" /><input
        ref="field"
        v-model="keyword"
        type="search"
        aria-label="搜索组件"
        placeholder="搜索组件…"
        @focus="focused = true"
        @blur="focused = false"
      />
    </div>
    <div
      class="search-action-wrap"
      :class="{ visible: showAction }"
      :aria-hidden="!showAction"
    >
      <button
        type="button"
        :tabindex="showAction ? 0 : -1"
        @pointerdown.prevent
        @click="cancel"
      >
        取消
      </button>
    </div>
  </div>
  <div class="mp-cell-group">
    <button
      v-for="item in list"
      :key="item"
      class="mp-cell is-clickable"
      type="button"
      @click="toast?.(`选中：${item}`)"
    >
      {{ item }}
    </button>
    <p v-if="!list.length" class="mp-cell">未找到匹配项</p>
  </div>

  <h3 class="mp-sec">禁用状态</h3>
  <div class="search-box round disabled">
    <input type="search" disabled aria-label="禁用搜索" value="禁用搜索" />
  </div>
</template>
<style scoped>
.search-demo {
  display: flex;
  align-items: center;
  margin: 12px 0;
}
.search-box {
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: center;
  gap: 6px;
  height: 38px;
  padding: 0 12px;
  border: 1px solid transparent;
  background: var(--m-fill-color-1);
}
.round {
  border-radius: 99px;
}
.square {
  border-radius: 8px;
}
.search-box input {
  flex: 1;
  width: 0;
  min-width: 0;
  outline: none;
  background: transparent;
  font-size: 14px;
}
.search-box:focus-within {
  border-color: var(--m-primary-color);
  box-shadow: 0 0 0 2px var(--m-primary-focus-ring);
  background: var(--m-bg-container);
}
.search-action-wrap {
  flex: none;
  overflow: hidden;
  max-width: 0;
  margin-left: 0;
  opacity: 0;
  pointer-events: none;
  transition:
    max-width 240ms var(--m-motion-ease-out),
    margin-left 240ms var(--m-motion-ease-out),
    opacity 180ms;
}
.search-action-wrap.visible {
  max-width: 120px;
  margin-left: 10px;
  opacity: 1;
  pointer-events: auto;
}
.search-action-wrap button {
  white-space: nowrap;
  transform: translateX(8px);
  transition: transform 240ms var(--m-motion-ease-out);
  color: var(--m-primary-color);
  font-size: 14px;
}
.search-action-wrap.visible button {
  transform: translateX(0);
}
.search-box.disabled {
  background: var(--m-disabled-bg);
  border-color: var(--m-disabled-border);
  color: var(--m-disabled-text);
  box-shadow: none;
}
</style>
