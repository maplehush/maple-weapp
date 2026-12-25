<script setup lang="ts">
import { ref } from 'vue';
const agree = ref(false);
const options = [
  { value: 'native', label: '纯原生零依赖' },
  { value: 'token', label: '三级 CSS Token' },
  { value: 'icon', label: 'Lucide 按需子集图标' },
  { value: 'mode', label: '受控 / 非受控双模式' },
];
const selected = ref(['native', 'token']);
function toggle(value: string) {
  selected.value = selected.value.includes(value)
    ? selected.value.filter((item) => item !== value)
    : [...selected.value, value];
}
</script>
<template>
  <section id="demo-basic">
    <h3 class="m-demo-section-title">基础用法</h3>
    <div class="mp-cell-group">
      <button
        type="button"
        role="checkbox"
        :aria-checked="agree"
        class="mp-cell is-clickable"
        @click="agree = !agree"
      >
        我已阅读并同意用户协议<span
          class="checkbox-mark"
          :class="{ 'is-checked': agree }"
          aria-hidden="true"
        />
      </button>
    </div>
  </section>
  <section id="demo-group">
    <div class="checkbox-section-head">
      <h3 class="m-demo-section-title">复选框组</h3>
      <span class="selection-count" aria-live="polite"
        >已选 {{ selected.length }} 项</span
      >
    </div>
    <div role="group" aria-label="组件库特性" class="mp-cell-group">
      <button
        v-for="option in options"
        :key="option.value"
        type="button"
        role="checkbox"
        :aria-checked="selected.includes(option.value)"
        class="mp-cell is-clickable"
        @click="toggle(option.value)"
      >
        {{ option.label
        }}<span
          class="checkbox-mark"
          :class="{ 'is-checked': selected.includes(option.value) }"
          aria-hidden="true"
        />
      </button>
    </div>
  </section>
  <section id="demo-shape">
    <h3 class="m-demo-section-title">自定义形状</h3>
    <div class="mp-cell-group">
      <button
        type="button"
        role="checkbox"
        aria-checked="true"
        aria-readonly="true"
        class="mp-cell"
      >
        圆形复选框<span class="checkbox-mark is-checked is-round" aria-hidden="true" />
      </button>
    </div>
  </section>
  <section id="demo-disabled">
    <h3 class="m-demo-section-title">禁用状态</h3>
    <div class="mp-cell-group">
      <button
        type="button"
        role="checkbox"
        aria-checked="true"
        class="mp-cell disabled-label"
        disabled
      >
        禁用已选<span
          class="checkbox-mark is-checked is-disabled"
          aria-hidden="true"
        /></button
      ><button
        type="button"
        role="checkbox"
        aria-checked="false"
        class="mp-cell disabled-label"
        disabled
      >
        禁用未选<span class="checkbox-mark is-disabled" aria-hidden="true" />
      </button>
    </div>
  </section>
</template>
<style scoped>
.checkbox-mark {
  appearance: none;
  display: grid;
  place-content: center;
  flex: none;
  width: 19px;
  height: 19px;
  border: 1px solid var(--m-border-level-2-color);
  border-radius: 5px;
  background: var(--m-bg-container);
  transition:
    background-color 150ms,
    border-color 150ms;
}
.checkbox-mark::before {
  content: '';
  width: 12px;
  height: 12px;
  color: white;
  background: currentcolor;
  -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='none' stroke='%23000' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round' d='M3 8.4l3.2 3.2L13 4.6'/%3E%3C/svg%3E");
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='none' stroke='%23000' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round' d='M3 8.4l3.2 3.2L13 4.6'/%3E%3C/svg%3E");
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-size: contain;
  mask-size: contain;
  transform: scale(0.5);
  opacity: 0;
  transition:
    transform 180ms var(--m-motion-ease-spring),
    opacity 120ms;
}
.checkbox-mark.is-checked {
  background: var(--m-primary-color);
  border-color: var(--m-primary-color);
}
.checkbox-mark.is-checked::before {
  transform: scale(1);
  opacity: 1;
  opacity: 1;
}
.checkbox-mark.is-disabled {
  background: var(--m-disabled-bg);
  border-color: var(--m-disabled-border);
}
.checkbox-mark.is-disabled::before {
  color: var(--m-disabled-text);
}
.disabled-label {
  color: var(--m-disabled-text);
}

.checkbox-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.selection-count {
  color: var(--m-text-secondary);
  font-size: 11px;
}
.checkbox-mark.is-round {
  border-radius: 50%;
}
</style>
