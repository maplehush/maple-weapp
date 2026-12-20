<script setup lang="ts">
import { ref, inject, onMounted, onUnmounted } from "vue";
import { demoScreenKey } from "../context";
const shapes = ["round", "pill"] as const;
const animations = ["zoom", "fade-up", "slide-right", "fade"] as const;
const shape = ref<(typeof shapes)[number]>("round");
const transition = ref<(typeof animations)[number]>("zoom");
const primary = ref(true);
const screen = inject(demoScreenKey);
const pageVisible = ref(false);
let body: HTMLElement | null = null;
function onPageScroll() {
  pageVisible.value = (body?.scrollTop ?? 0) >= 240;
}
onMounted(() => {
  body = screen?.value?.querySelector(".mp-body") ?? null;
  body?.addEventListener("scroll", onPageScroll, { passive: true });
});
onUnmounted(() => body?.removeEventListener("scroll", onPageScroll));
function goPageTop() {
  body?.scrollTo({ top: 0, behavior: "smooth" });
}

const box = ref<HTMLElement>();
const visible = ref(false);
function goTop() {
  box.value?.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}
</script>
<template>
  <h3 class="mp-sec">形态、配色与动画</h3>
  <div class="mp-wrap-row">
    <button
      v-for="item in shapes"
      :key="item"
      type="button"
      class="mp-btn mp-btn--sm"
      :class="shape === item ? 'mp-btn--primary' : 'mp-btn--default'"
      :aria-pressed="shape === item"
      @click="shape = item"
    >
      {{ item === "round" ? "圆形" : "胶囊" }}
    </button>
    <button
      type="button"
      class="mp-btn mp-btn--default mp-btn--sm"
      :aria-pressed="primary"
      @click="primary = !primary"
    >
      {{ primary ? "主色" : "白卡" }}
    </button>
  </div>
  <div class="mp-wrap-row bt-animations">
    <button
      v-for="item in animations"
      :key="item"
      type="button"
      class="mp-btn mp-btn--sm"
      :class="transition === item ? 'mp-btn--primary' : 'mp-btn--default'"
      :aria-pressed="transition === item"
      @click="transition = item"
    >
      {{ item }}
    </button>
  </div>
  <h3 class="mp-sec">局部滚动列表</h3>
  <div class="bt-box">
    <div
      ref="box"
      class="bt-list"
      role="region"
      aria-label="可滚动示例列表"
      tabindex="0"
      @scroll="visible = (box?.scrollTop ?? 0) >= 120"
    >
      <div v-for="i in 30" :key="i" class="bt-item">列表内容项 #{{ i }}</div>
    </div>
    <Transition :name="`bt-${transition}`">
      <button
        v-if="visible"
        type="button"
        class="bt-button"
        :class="[shape, { primary }]"
        aria-label="回到顶部"
        @click="goTop"
      >
        <span class="m-icon-glyph m-icon-arrow-up" aria-hidden="true" /><span
          v-if="shape === 'pill'"
          >顶部</span
        >
      </button>
    </Transition>
  </div>
  <h3 class="mp-sec">整页滚动回顶</h3>
  <p class="page-hint">上滑整个预览页超过 240px，点击右下角按钮回顶。</p>
  <div v-for="i in 20" :key="i" class="page-item">整页内容卡片 #{{ i }}</div>
  <button
    v-if="pageVisible"
    type="button"
    class="bt-button page-back"
    :class="[shape, { primary }]"
    aria-label="整页回到顶部"
    @click="goPageTop"
  >
    <span class="m-icon-glyph m-icon-arrow-up" /><span v-if="shape === 'pill'"
      >顶部</span
    >
  </button>
</template>
<style scoped>
.bt-animations {
  margin-top: 8px;
}
.bt-box {
  position: relative;
  height: 280px;
  border: 1px solid var(--m-border-color);
  border-radius: 10px;
  overflow: hidden;
  background: var(--m-bg-container);
}
.bt-list {
  height: 100%;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 8px;
}
.bt-item {
  margin-bottom: 8px;
  padding: 12px;
  border-radius: 6px;
  background: var(--m-fill-color-1);
  font-size: 13px;
}
.bt-button {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 42px;
  min-width: 42px;
  border: 1px solid var(--m-border-color);
  border-radius: 50%;
  background: var(--m-bg-elevated);
  color: var(--m-text-primary);
  box-shadow: 0 3px 12px rgb(0 0 0 / 12%);
  font-size: 12px;
}
.bt-button.pill {
  padding: 0 13px;
  border-radius: 99px;
}
.bt-button.primary {
  color: white;
  background: var(--m-primary-color);
  border-color: transparent;
}
[class*="bt-"][class*="-active"] {
  transition:
    transform 220ms var(--m-motion-ease-out),
    opacity 220ms ease;
}
.bt-zoom-enter-from,
.bt-zoom-leave-to {
  transform: scale(0.6);
  opacity: 0;
}
.bt-fade-up-enter-from,
.bt-fade-up-leave-to {
  transform: translateY(16px);
  opacity: 0;
}
.bt-slide-right-enter-from,
.bt-slide-right-leave-to {
  transform: translateX(100%);
  opacity: 0;
}
.bt-fade-enter-from,
.bt-fade-leave-to {
  opacity: 0;
}
.page-item {
  margin-top: 8px;
  padding: 24px 12px;
  background: var(--m-bg-container);
  border-radius: 8px;
  font-size: 13px;
}
.page-hint {
  color: var(--m-text-secondary);
  font-size: 12px;
}
.page-back {
  position: absolute;
  bottom: 28px;
  right: 16px;
  z-index: 10;
}
</style>
