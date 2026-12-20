<script setup lang="ts">
import { nextTick, onMounted, onBeforeUnmount, watch } from "vue";
const props = defineProps<{
  columns: { label: string; value: string | number; disabled?: boolean }[][];
  indexes: number[];
}>();
const emit = defineEmits<{ change: [column: number, index: number] }>();
const elements: HTMLElement[] = [];
const timers = new Map<number, ReturnType<typeof setTimeout>>();
function sync() {
  nextTick(() =>
    elements.forEach((el, index) => {
      if (el && Math.abs(el.scrollTop - (props.indexes[index] || 0) * 44) > 1)
        el.scrollTop = (props.indexes[index] || 0) * 44;
    }),
  );
}
function choose(column: number, index: number) {
  const list = props.columns[column];
  if (!list?.length) return;
  index = Math.max(0, Math.min(list.length - 1, index));
  if (list[index].disabled) return;
  emit("change", column, index);
  elements[column]?.scrollTo({ top: index * 44, behavior: "smooth" });
}
function scroll(column: number) {
  clearTimeout(timers.get(column));
  timers.set(
    column,
    setTimeout(() => {
      const el = elements[column],
        list = props.columns[column];
      if (!el || !list) return;
      let index = Math.max(
        0,
        Math.min(list.length - 1, Math.round(el.scrollTop / 44)),
      );
      if (list[index]?.disabled) index = list.findIndex((opt) => !opt.disabled);
      if (index >= 0 && index !== props.indexes[column])
        emit("change", column, index);
      else if (index >= 0) el.scrollTop = index * 44;
    }, 100),
  );
}
function keys(e: KeyboardEvent, column: number) {
  if (!["ArrowUp", "ArrowDown"].includes(e.key)) return;
  e.preventDefault();
  const step = e.key === "ArrowUp" ? -1 : 1;
  let next = (props.indexes[column] || 0) + step;
  while (props.columns[column]?.[next]?.disabled) next += step;
  choose(column, next);
}
onMounted(sync);
watch(() => [props.indexes, props.columns], sync, { deep: true });
onBeforeUnmount(() => timers.forEach(clearTimeout));
</script>
<template>
  <div class="wheel-body">
    <div class="wheel-highlight" />
    <div
      v-for="(column, c) in columns"
      :key="c"
      :ref="
        (el) => {
          if (el) elements[c] = el as HTMLElement;
        }
      "
      class="wheel-column"
      role="listbox"
      :aria-label="`第 ${c + 1} 列`"
      tabindex="0"
      @scroll="scroll(c)"
      @keydown="keys($event, c)"
    >
      <button
        v-for="(option, index) in column"
        :key="option.value"
        type="button"
        role="option"
        :aria-selected="indexes[c] === index"
        :disabled="option.disabled"
        class="wheel-item"
        :class="{ active: indexes[c] === index }"
        @click="choose(c, index)"
      >
        {{ option.label }}
      </button>
    </div>
    <div class="wheel-fade top" />
    <div class="wheel-fade bottom" />
  </div>
</template>
<style scoped>
.wheel-body {
  height: 240px;
  position: relative;
  display: flex;
  isolation: isolate;
  overflow: hidden;
}
.wheel-highlight {
  position: absolute;
  left: 12px;
  right: 12px;
  top: 98px;
  height: 44px;
  border-radius: 9px;
  background: var(--m-picker-highlight-bg, var(--m-fill-color-1));
  pointer-events: none;
  z-index: -1;
}
.wheel-column {
  flex: 1;
  min-width: 0;
  height: 240px;
  overflow-y: auto;
  scroll-snap-type: y mandatory;
  scroll-padding: 98px 0;
  padding: 98px 0;
  box-sizing: border-box;
  scrollbar-width: none;
  overscroll-behavior: contain;
}
.wheel-column::-webkit-scrollbar {
  display: none;
}
.wheel-item {
  height: 44px;
  line-height: 44px;
  display: block;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 0 8px;
  text-align: center;
  scroll-snap-align: start;
  font-size: 14px;
  color: var(--m-text-secondary);
}
.wheel-item.active {
  font-weight: 600;
  font-size: 15px;
  color: var(--m-text-primary);
}
.wheel-item:disabled {
  opacity: 0.35;
}
.wheel-fade {
  position: absolute;
  left: 0;
  right: 0;
  height: 80px;
  z-index: 2;
  pointer-events: none;
}
.top {
  top: 0;
  background: linear-gradient(180deg, var(--m-bg-container) 12%, transparent);
}
.bottom {
  bottom: 0;
  background: linear-gradient(0deg, var(--m-bg-container) 12%, transparent);
}
</style>
