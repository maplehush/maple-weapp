<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue';
const demos = [
  { title: '默认两行自适应', min: 2, max: 0, variant: 'outlined' },
  { title: '一行起步', min: 1, max: 0, variant: 'outlined' },
  { title: '最多四行内部滚动', min: 2, max: 4, variant: 'outlined' },
  ...['outlined', 'filled', 'borderless', 'underlined'].map((variant) => ({
    title: variant,
    min: 1,
    max: 0,
    variant,
  })),
];
const values = ref(demos.map(() => ''));
const fields: HTMLTextAreaElement[] = [];
function resize(index: number) {
  const field = fields[index];
  if (!field) return;
  field.style.height = '0px';
  const min = demos[index].min * 22;
  const max = demos[index].max ? demos[index].max * 22 : Infinity;
  field.style.height = Math.max(min, Math.min(field.scrollHeight, max)) + 'px';
}
function capture(element: unknown, index: number) {
  if (element instanceof HTMLTextAreaElement) fields[index] = element;
}
onMounted(async () => {
  await nextTick();
  demos.forEach((_, index) => resize(index));
});
</script>
<template>
  <template v-for="(demo, index) in demos" :key="demo.title + index">
    <h3 class="mp-sec">{{ demo.title }}</h3>
    <div class="textarea-control" :class="demo.variant">
      <textarea
        :ref="(el) => capture(el, index)"
        v-model="values[index]"
        :aria-label="demo.title"
        maxlength="140"
        :rows="demo.min"
        placeholder="请输入内容…"
        @input="resize(index)"
      />
      <div
        class="textarea-count"
        :class="{
          'with-grip': demo.variant === 'outlined' || demo.variant === 'filled',
        }"
      >
        {{ values[index].length }} / 140
      </div>
      <div
        v-if="demo.variant === 'outlined' || demo.variant === 'filled'"
        class="textarea-grip"
        aria-hidden="true"
      />
    </div>
  </template>
</template>
<style scoped>
.textarea-control {
  position: relative;
  padding: 10px 12px;
  border: 1px solid var(--m-border-level-2-color);
  border-radius: 9px;
  background: var(--m-bg-container);
  transition:
    border-color 150ms,
    box-shadow 150ms;
}
.textarea-control textarea {
  display: block;
  width: 100%;
  border: 0;
  padding: 0;
  font-size: 14px;
  line-height: 22px;
  background: transparent;
  resize: none;
  outline: none;
}
.textarea-control:focus-within {
  border-color: var(--m-primary-color);
  box-shadow: 0 0 0 2px var(--m-primary-focus-ring);
}
.filled {
  background: var(--m-fill-color-1);
  border-color: transparent;
}
.filled:focus-within {
  background: var(--m-bg-container);
}
.borderless,
.borderless:focus-within {
  border-color: transparent;
  background: transparent;
  box-shadow: none;
}
.underlined,
.underlined:focus-within {
  border-width: 0 0 1px;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}
.textarea-count {
  margin-top: 4px;
  text-align: right;
  color: var(--m-text-placeholder);
  font-size: 11px;
}
.with-grip {
  padding-right: 12px;
}
.textarea-grip {
  position: absolute;
  right: 6px;
  bottom: 6px;
  width: 8px;
  height: 8px;
  pointer-events: none;
  background: linear-gradient(
    135deg,
    transparent 0%,
    transparent 40%,
    var(--m-border-level-2-color) 40%,
    var(--m-border-level-2-color) 52%,
    transparent 52%,
    transparent 72%,
    var(--m-border-level-2-color) 72%,
    var(--m-border-level-2-color) 84%,
    transparent 84%
  );
}
.textarea-control.disabled {
  background: var(--m-disabled-bg);
  border-color: var(--m-disabled-border);
  color: var(--m-disabled-text);
  box-shadow: none;
}
</style>
