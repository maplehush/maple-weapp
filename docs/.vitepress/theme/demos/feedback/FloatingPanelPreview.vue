<script setup lang="ts">
import { ref, onBeforeUnmount, watch } from "vue";
import { nearestPanelAnchor } from "../../../../../src/common/utils/floating";
const props = withDefaults(
  defineProps<{ contentDraggable?: boolean; showControls?: boolean }>(),
  { contentDraggable: false, showControls: true },
);
const anchors = [80, 220, 360],
  height = ref(80),
  moving = ref(false),
  content = ref<HTMLElement>(),
  status = ref("80px");
let pointer:
  | {
      id: number;
      y: number;
      x: number;
      height: number;
      lastY: number;
      lastTime: number;
      velocity: number;
      source: "header" | "content";
      scrollTop: number;
      direction: string;
      moved: boolean;
      target: HTMLElement;
    }
  | undefined;
function setHeight(value: number) {
  cancel();
  height.value = Math.max(anchors[0], Math.min(anchors[anchors.length - 1], value));
  status.value = `${height.value}px`;
}
function start(e: PointerEvent, source: "header" | "content") {
  if (source === "content" && !props.contentDraggable) return;
  pointer = {
    id: e.pointerId,
    y: e.clientY,
    x: e.clientX,
    height: height.value,
    lastY: e.clientY,
    lastTime: e.timeStamp,
    velocity: 0,
    source,
    scrollTop: content.value?.scrollTop || 0,
    direction: "",
    moved: false,
    target: e.currentTarget as HTMLElement,
  };
  if (source === "header") pointer.target.setPointerCapture(e.pointerId);
}
function move(e: PointerEvent) {
  const p = pointer;
  if (!p || p.id !== e.pointerId) return;
  const dy = p.y - e.clientY,
    dx = e.clientX - p.x;
  if (!p.direction) {
    if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      p.direction = "scroll";
      return;
    }
    if (
      p.source === "content" &&
      !((dy > 0 && p.height < 360) || (dy < 0 && (content.value?.scrollTop || 0) <= 0))
    ) {
      p.direction = "scroll";
      if (content.value) content.value.scrollTop = p.scrollTop + dy;
      return;
    }
    p.direction = "panel";
    p.target.setPointerCapture(e.pointerId);
  }
  if (p.direction !== "panel") {
    if (p.source === "content" && Math.abs(dy) >= Math.abs(dx) && content.value) {
      content.value.scrollTop = p.scrollTop + dy;
      e.preventDefault();
    }
    return;
  }
  e.preventDefault();
  p.moved = true;
  moving.value = true;
  const raw = p.height + dy;
  height.value =
    raw > 360 ? 360 + (raw - 360) * 0.25 : raw < 80 ? 80 - (80 - raw) * 0.25 : raw;
  const dt = e.timeStamp - p.lastTime;
  if (dt > 0) p.velocity = Math.max(-2, Math.min(2, (p.lastY - e.clientY) / dt));
  p.lastY = e.clientY;
  p.lastTime = e.timeStamp;
}
function end(e: PointerEvent) {
  const p = pointer;
  if (!p || p.id !== e.pointerId) return;
  pointer = undefined;
  moving.value = false;
  if (!p.moved) return;
  const v = e.timeStamp - p.lastTime <= 80 ? p.velocity : 0;
  height.value = nearestPanelAnchor(
    anchors,
    height.value + (Math.abs(v) > 0.35 ? v * 120 : 0),
  );
  status.value = `${height.value}px`;
}
function cancel() {
  if (pointer) {
    if (pointer.target.hasPointerCapture(pointer.id))
      pointer.target.releasePointerCapture(pointer.id);
    height.value = pointer.height;
    pointer = undefined;
  }
  moving.value = false;
}
watch(() => props.contentDraggable, cancel);
onBeforeUnmount(cancel);
</script>
<template>
  <div v-if="showControls" class="mp-wrap-row anchor-actions">
    <button
      v-for="value in anchors"
      :key="value"
      type="button"
      class="mp-btn mp-btn--default mp-btn--sm"
      :aria-pressed="height === value"
      @click="setHeight(value)"
    >
      {{ value }}px
    </button>
  </div>
  <div class="panel-stage">
    <span>拖动底部把手展开面板</span>
    <section
      class="floating-panel"
      :class="{ moving }"
      :style="{ transform: `translate3d(0,${360 - height}px,0)` }"
      aria-label="浮动面板"
    >
      <div
        class="panel-header"
        aria-label="面板拖拽把手"
        @pointerdown="start($event, 'header')"
        @pointermove="move"
        @pointerup="end"
        @pointercancel="cancel"
      >
        <i />
      </div>
      <div
        ref="content"
        class="panel-content"
        :style="{
          height: `${Math.max(0, height - 30)}px`,
          touchAction: contentDraggable ? 'none' : 'pan-y',
        }"
        @pointerdown="start($event, 'content')"
        @pointermove="move"
        @pointerup="end"
        @pointercancel="cancel"
      >
        <p>列表顶部下拉收起；最高档可滚动。</p>
        <div v-for="n in 20" :key="n" class="mp-cell">内容列表 {{ n }}</div>
      </div>
    </section>
  </div>
  <p role="status" class="mp-desc">当前高度 {{ status }}</p>
</template>
<style scoped>
.panel-stage {
  height: 400px;
  margin: 12px;
  position: relative;
  overflow: hidden;
  background: var(--m-bg-page);
  border: 1px dashed var(--m-border-color);
  border-radius: 12px;
  font-size: 12px;
  color: var(--m-text-secondary);
}
.panel-stage > span {
  display: block;
  padding: 12px;
}
.floating-panel {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 360px;
  border-radius: 16px 16px 0 0;
  box-shadow: 0 -6px 18px #0002;
  background: var(--m-bg-container);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
  overflow: hidden;
}
.floating-panel.moving {
  transition: none;
}
.panel-header {
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;
  cursor: ns-resize;
}
.panel-header i {
  width: 36px;
  height: 4px;
  border-radius: 99px;
  background: var(--m-border-color);
}
.panel-content {
  overflow: auto;
  overscroll-behavior: contain;
}
.panel-content p {
  padding: 12px;
}
.panel-content .mp-cell {
  min-height: 44px;
}
.anchor-actions {
  gap: 8px;
}
.anchor-actions button {
  border-radius: 999px;
}
.anchor-actions button[aria-pressed="true"] {
  color: var(--m-primary-color);
  border-color: var(--m-primary-color);
}
</style>
