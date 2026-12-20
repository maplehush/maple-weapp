<script setup lang="ts">
import { computed } from "vue";
import type { CascadeNode } from "./cascader-types";
const props = withDefaults(
  defineProps<{
    options: CascadeNode[];
    path: CascadeNode[];
    active: number;
    theme?: string;
    loading?: boolean;
  }>(),
  { theme: "tab", loading: false },
);
const emit = defineEmits<{ active: [number]; select: [CascadeNode] }>();
const levels = computed(() =>
  Array.from({ length: props.path.length + 1 }, (_, i) =>
    i === 0 ? props.options : props.path[i - 1].children || [],
  ),
);
let start: { x: number; y: number } | undefined,
  suppress = false;
function down(e: PointerEvent) {
  start = { x: e.clientX, y: e.clientY };
  suppress = false;
}
function up(e: PointerEvent) {
  if (!start) return;
  const dx = e.clientX - start.x,
    dy = e.clientY - start.y;
  start = undefined;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
    suppress = true;
    emit(
      "active",
      Math.max(
        0,
        Math.min(props.path.length, props.active + (dx < 0 ? 1 : -1)),
      ),
    );
  }
}
function capture(e: MouseEvent) {
  if (suppress && e.detail > 0) {
    e.preventDefault();
    e.stopPropagation();
    suppress = false;
  }
}
</script>
<template>
  <div class="cascade-panel" @pointerdown.capture="suppress=false" @click.capture="capture">
    <div class="cascade-nav" :class="{ step: theme === 'step' }">
      <button
        v-for="(_, i) in levels"
        :key="i"
        type="button"
        :class="{ active: active === i, done: i < path.length }"
        @click="emit('active', i)"
      >
        <span v-if="theme === 'step'" class="rail"
          ><i /><b v-if="i < levels.length - 1" /></span
        ><span>{{ path[i]?.label || "请选择" }}</span
        ><span v-if="theme === 'step'">›</span>
      </button>
    </div>
    <div
      class="cascade-viewport"
      @pointerdown="down"
      @pointerup="up"
      @pointercancel="start = undefined"
    >
      <div
        class="cascade-track"
        :style="{ transform: `translateX(-${active * 100}%)` }"
      >
        <div
          v-for="(list, level) in levels"
          :key="level"
          class="cascade-pane"
          :aria-hidden="active !== level"
        >
          <p v-if="loading && level === path.length" role="status">
            正在加载子级...
          </p>
          <button
            v-for="node in list"
            :key="node.value"
            type="button"
            :disabled="node.disabled || loading || active !== level"
            :class="{ selected: path[level]?.value === node.value }"
            @click="emit('select', node)"
          >
            {{ node.label
            }}<i
              v-if="path[level]?.value === node.value"
              class="cascade-check"
            />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.cascade-panel {
  height: 70vh;
  max-height: 430px;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.cascade-nav {
  display: flex;
  gap: 18px;
  overflow: auto;
  padding: 0 16px;
  flex: none;
  border-bottom: 1px solid var(--m-border-color);
}
.cascade-nav button {
  height: 42px;
  white-space: nowrap;
  position: relative;
  color: var(--m-text-secondary);
  font-size: 14px;
  flex: none;
}
.cascade-nav .active {
  color: var(--m-primary-color);
  font-weight: 600;
}
.cascade-nav:not(.step) .active:after {
  position: absolute;
  content: "";
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  border-radius: 99px;
  background: var(--m-primary-color);
}
.cascade-nav.step {
  display: block;
  max-height: 28vh;
  padding: 4px 16px 8px;
}
.step button {
  display: flex;
  gap: 10px;
  align-items: center;
  width: 100%;
  height: 38px;
}
.step button > span:nth-child(2) {
  flex: 1;
  text-align: left;
}
.rail {
  width: 12px;
  height: 100%;
  position: relative;
  display: grid;
  place-items: center;
}
.rail i {
  width: 8px;
  height: 8px;
  z-index: 1;
  border: 2px solid var(--m-primary-color);
  border-radius: 50%;
  background: var(--m-bg-container);
}
.done .rail i {
  background: var(--m-primary-color);
}
.rail b {
  position: absolute;
  top: 50%;
  bottom: -50%;
  width: 1.5px;
  background: var(--m-primary-color);
  opacity: 0.35;
}
.cascade-viewport {
  overflow: hidden;
  flex: 1;
  min-height: 0;
  touch-action: pan-y;
}
.cascade-track {
  display: flex;
  height: 100%;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}
.cascade-pane {
  flex: 0 0 100%;
  min-width: 0;
  height: 100%;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 6px 0 16px;
}
.cascade-pane button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 48px;
  padding: 0 18px;
  width: 100%;
  font-size: 14px;
  color: var(--m-text-primary);
}
.cascade-pane button.selected {
  font-weight: 600;
  color: var(--m-primary-color);
}
.cascade-pane button:disabled {
  opacity: 0.38;
}
.cascade-check {
  width: 12px;
  height: 7px;
  border-left: 2.5px solid var(--m-primary-color);
  border-bottom: 2.5px solid var(--m-primary-color);
  transform: rotate(-45deg) translateY(-2px);
}
.cascade-pane p {
  padding: 16px;
}
</style>
