<script setup lang="ts">
import { ref, nextTick, onMounted, onBeforeUnmount } from "vue";
import { SIDE_CATEGORIES } from "../../../../../example/pages/shared/experience";
import { createScrollLink } from "../../../../../example/pages/shared/scroll-link";
const active = ref(0),
  content = ref<HTMLElement>(),
  nav = ref<HTMLElement>(),
  groups = SIDE_CATEGORIES;
const controller = createScrollLink((index) => {
  active.value = index;
  center(index);
});
let observer: ResizeObserver | undefined;
function center(index: number) {
  nextTick(() => {
    const node = nav.value?.querySelectorAll<HTMLElement>("button")[index];
    if (node && nav.value)
      nav.value.scrollTo({
        top: Math.max(
          0,
          node.offsetTop - (nav.value.clientHeight - node.offsetHeight) / 2,
        ),
        behavior: "smooth",
      });
  });
}
function measure() {
  if (!content.value) return;
  const el = content.value;
  controller.geometry(
    Array.from(el.querySelectorAll<HTMLElement>("section")).map(
      (node) => node.offsetTop,
    ),
    el.clientHeight,
  );
}
function select(index: number) {
  controller.tap();
  active.value = index;
  center(index);
  const node = content.value?.querySelectorAll<HTMLElement>("section")[index];
  if (node)
    content.value?.scrollTo({ top: node.offsetTop, behavior: "smooth" });
}
function scroll() {
  if (content.value)
    controller.scroll(content.value.scrollTop, content.value.scrollHeight);
}
onMounted(() => {
  measure();
  observer = new ResizeObserver(measure);
  if (content.value) observer.observe(content.value);
});
onBeforeUnmount(() => {
  controller.dispose();
  observer?.disconnect();
});
</script>
<template>
  <h3 class="mp-sec">左右分栏双向联动</h3>
  <div class="side-demo">
    <nav ref="nav" class="m-side-bar">
      <button
        v-for="(group, index) in groups"
        :key="group.key"
        type="button"
        class="m-side-bar-item"
        :class="{
          'm-side-bar-item--active': active === index,
          'm-side-bar-item--prev': index === active - 1,
          'm-side-bar-item--next': index === active + 1,
        }"
        :aria-pressed="active === index"
        @click="select(index)"
      >
        <i v-if="active === index" class="m-side-bar-item__bar" /><span
          class="m-side-bar-item__inner"
          ><span>{{ group.label }}</span
          ><i v-if="group.badge === 'dot'" class="m-side-bar-item__dot" /><small
            v-else-if="group.badge"
            class="m-side-bar-item__badge"
            >{{ group.badge }}</small
          ></span
        >
      </button>
    </nav>
    <div
      ref="content"
      class="side-content"
      role="region"
      aria-label="分类内容"
      @scroll="scroll"
      @pointerdown="controller.release()"
      @wheel="controller.release()"
    >
      <section v-for="group in groups" :key="group.key">
        <h4>{{ group.label }}</h4>
        <p v-for="item in group.items" :key="item">{{ item }}</p>
      </section>
      <div class="sidebar-right-spacer" />
    </div>
  </div>
  <h3 class="mp-sec">禁用状态</h3>
  <button class="mp-btn mp-btn--default" disabled>暂未开放</button>
</template>
<style scoped>
.side-demo {
  display: flex;
  height: 300px;
  overflow: hidden;
  background: var(--m-bg-container);
}
.m-side-bar {
  position: relative;
  width: 98px;
  flex: none;
  height: 100%;
  overflow: auto;
  background: var(--m-fill-color-1);
  scrollbar-width: none;
}
.m-side-bar-item {
  position: relative;
  width: 100%;
  min-height: 58px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  background: var(--m-fill-color-1);
  color: var(--m-text-secondary);
  padding: 12px 10px;
}
.m-side-bar-item--active {
  background: var(--m-bg-container);
  color: var(--m-primary-color);
  font-weight: 600;
}
.m-side-bar-item--prev {
  border-bottom-right-radius: 10px;
}
.m-side-bar-item--next {
  border-top-right-radius: 10px;
}
.m-side-bar-item__bar {
  position: absolute;
  left: 0;
  top: 50%;
  width: 3px;
  height: 18px;
  transform: translateY(-50%);
  border-radius: 0 99px 99px 0;
  background: var(--m-primary-color);
}
.m-side-bar-item__inner {
  position: relative;
}
.m-side-bar-item__dot {
  position: absolute;
  top: -2px;
  right: -6px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--m-danger-color);
}
.m-side-bar-item__badge {
  position: absolute;
  top: -6px;
  right: -12px;
  min-width: 14px;
  border-radius: 99px;
  padding: 0 4px;
  color: white;
  background: var(--m-danger-color);
  font-size: 9px;
}
.side-content {
  position: relative;
  flex: 1;
  min-width: 0;
  overflow: auto;
  overscroll-behavior: contain;
}
.side-content section {
  min-height: 180px;
  box-sizing: border-box;
  padding: 12px;
  font-size: 13px;
}
.side-content p {
  padding: 12px;
  background: var(--m-fill-color-1);
  margin-top: 6px;
  border-radius: 6px;
}
.sidebar-right-spacer {
  height: 120px;
}
</style>
