<script setup lang="ts">
import { computed, inject, nextTick, ref } from "vue";
import type { MShareSheetOption } from "../../../../../src/share-sheet/types";
import { isImagePath } from "../../../../../src/common/utils/validator";
import { withBase } from "vitepress";
import { demoScreenKey } from "../context";
const screen = inject(demoScreenKey),
  target = computed(() => screen?.value),
  visible = ref(false),
  multi = ref(false),
  message = ref(""),
  dialog = ref<HTMLElement>();
let previous: HTMLElement | undefined;
const primary: MShareSheetOption[] = [
  {
    name: "微信好友",
    icon: "message-circle",
    openType: "share",
    color: "#fff",
    bgColor: "#07c160",
  },
  { name: "复制链接", icon: "link" },
  { name: "保存图片", icon: "download" },
  { name: "图片图标", icon: withBase("/images/stroll-fab.png") },
  { name: "暂不可用", icon: "share-2", disabled: true },
];
const secondary: MShareSheetOption[] = [
  { name: "收藏", icon: "heart" },
  { name: "更多", icon: "ellipsis" },
];
const rows = computed(() => (multi.value ? [primary, secondary] : [primary]));
async function open(value: boolean) {
  previous = document.activeElement as HTMLElement;
  multi.value = value;
  visible.value = true;
  await nextTick();
  dialog.value?.focus();
}
function close() {
  visible.value = false;
  previous?.focus();
}
function select(option: MShareSheetOption) {
  if (option.disabled) return;
  message.value =
    option.openType === "share"
      ? "H5 仅模拟选择；请在小程序真机验证微信转发"
      : `选择：${option.name}`;
  close();
}
function keydown(e: KeyboardEvent) {
  if (e.key === "Escape") {
    e.stopPropagation();
    close();
  }
  if (e.key !== "Tab") return;
  const items = Array.from(
    dialog.value?.querySelectorAll<HTMLButtonElement>(
      "button:not(:disabled)",
    ) || [],
  );
  const first = items[0],
    last = items.at(-1);
  if (
    e.shiftKey &&
    (document.activeElement === first ||
      document.activeElement === dialog.value)
  ) {
    e.preventDefault();
    last?.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first?.focus();
  }
}
</script>
<template>
  <h3 class="mp-sec">横向滚动分享菜单</h3>
  <div class="mp-wrap-row">
    <button class="mp-btn mp-btn--primary" @click="open(false)">
      单行分享面板</button
    ><button class="mp-btn mp-btn--default" @click="open(true)">
      多行分享面板
    </button>
  </div>
  <p class="mp-desc" role="status">
    {{ message || "微信转发由小程序原生按钮触发，H5 仅展示交互。" }}
  </p>
  <Teleport :to="target || 'body'" :disabled="!target"
    ><div
      v-if="visible"
      class="share-overlay"
      @click.self="close"
      @touchmove.self.prevent
      @wheel.self.prevent
    >
      <section
        ref="dialog"
        class="share-panel"
        role="dialog"
        aria-modal="true"
        aria-label="分享给朋友"
        tabindex="-1"
        @keydown="keydown"
      >
        <header>
          <h3>分享给朋友</h3>
          <p>选择分享方式</p>
        </header>
        <div class="share-rows">
          <div v-for="(row, r) in rows" :key="r" class="share-row">
            <button
              v-for="option in row"
              :key="option.name"
              :disabled="option.disabled"
              class="share-item"
              @click="select(option)"
            >
              <span
                class="share-icon"
                :style="{
                  backgroundColor: option.bgColor,
                  color: option.color,
                }"
                ><img
                  v-if="isImagePath(option.icon)"
                  :src="option.icon"
                  alt="" /><i
                  v-else
                  :class="`m-icon-glyph m-icon-${option.icon}`"
                  aria-hidden="true" /></span
              ><span>{{ option.name }}</span>
            </button>
          </div>
        </div>
        <button class="share-cancel" @click="close">取消</button>
      </section>
    </div></Teleport
  >
</template>
<style scoped>
.share-overlay {
  position: absolute;
  inset: 0;
  z-index: 1000;
  background: #0006;
  display: flex;
  align-items: flex-end;
  overscroll-behavior: contain;
  touch-action: auto;
}
.share-panel {
  width: 100%;
  max-height: 85%;
  overflow: auto;
  background: var(--m-bg-container);
  color: var(--m-text-primary);
  border-radius: 16px 16px 0 0;
  outline: none;
  touch-action: auto;
}
.share-panel header {
  padding: 16px 16px 6px;
  text-align: center;
}
.share-panel h3 {
  font-size: 15px;
  font-weight: 600;
}
.share-panel header p {
  font-size: 12px;
  color: var(--m-text-secondary);
  margin-top: 4px;
}
.share-rows {
  padding: 8px 0 12px;
}
.share-row {
  display: flex;
  overflow-x: auto;
  gap: 6px;
  padding: 0 10px;
  touch-action: pan-x;
  scrollbar-width: none;
  overscroll-behavior-x: contain;
}
.share-row + .share-row {
  border-top: 1px solid var(--m-border-color);
  margin-top: 12px;
  padding-top: 12px;
}
.share-item {
  width: 74px;
  flex: none;
  padding: 4px 3px;
  display: flex;
  align-items: center;
  flex-direction: column;
  font-size: 12px;
  white-space: nowrap;
}
.share-item:disabled {
  opacity: 0.4;
}
.share-icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--m-bg-page);
  margin-bottom: 7px;
  font-size: 22px;
}
.share-icon img {
  width: 22px;
  height: 22px;
  object-fit: contain;
}
.share-cancel {
  display: block;
  width: 100%;
  height: 58px;
  border-top: 8px solid var(--m-bg-page);
  font-size: 15px;
}
.share-item:enabled:active,
.share-cancel:active {
  opacity: 0.72;
}
</style>
