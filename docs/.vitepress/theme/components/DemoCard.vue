<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useId,
  useSlots,
  watch,
} from "vue";
import { useDemoBridge } from "../composables/useDemoBridge";
const props = withDefaults(
  defineProps<{
    title: string;
    description?: string;
    demoId?: string;
    defaultCollapsed?: boolean;
    collapseHeight?: number;
  }>(),
  { description: "", demoId: "", defaultCollapsed: true, collapseHeight: 216 },
);
const slots = useSlots();
const { locateInPhone } = useDemoBridge();
const cardId = useId();
const TAB_DEFS = [
  { key: "wxml", label: "WXML" },
  { key: "ts", label: "TS" },
  { key: "json", label: "JSON" },
  { key: "scss", label: "SCSS" },
] as const;
const availableTabs = computed(() =>
  TAB_DEFS.filter((tab) => Boolean(slots[tab.key])),
);
const isMultiFile = computed(() => availableTabs.value.length > 1);
// A single named slot must render too, including during SSR.
const activeTab = ref<string>(availableTabs.value[0]?.key || "default");
const codeBoxRef = ref<HTMLElement>();
const isOverflow = ref(false);
const collapsed = ref(props.defaultCollapsed);
const copied = ref(false);
const copyMessage = ref("");
const height = computed(() =>
  Number.isFinite(props.collapseHeight)
    ? Math.max(80, props.collapseHeight)
    : 216,
);
let observer: ResizeObserver | undefined;
let copyTimer: ReturnType<typeof setTimeout> | undefined;
let frame = 0;
let alive = true;
function measureOverflow() {
  isOverflow.value = (codeBoxRef.value?.scrollHeight || 0) > height.value + 2;
}
function scheduleMeasure() {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(measureOverflow);
}
function handleLocate() {
  locateInPhone(props.demoId);
}
async function handleCopy() {
  const text = Array.from(codeBoxRef.value?.querySelectorAll("pre code") || [])
    .map((code) => code.textContent || "")
    .join("\n");
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    if (!alive) return;
    copied.value = true;
    copyMessage.value = "代码已复制";
  } catch {
    if (!alive) return;
    copied.value = false;
    copyMessage.value = "复制失败，请选择代码后手动复制";
  }
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copied.value = false;
    copyMessage.value = "";
  }, 1600);
}
function changeTab(key: string) {
  activeTab.value = key;
  collapsed.value = props.defaultCollapsed;
  copied.value = false;
  copyMessage.value = "";
}
function onTabKey(event: KeyboardEvent) {
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  const tabs = availableTabs.value;
  const current = tabs.findIndex((tab) => tab.key === activeTab.value);
  const index =
    event.key === "Home"
      ? 0
      : event.key === "End"
        ? tabs.length - 1
        : (current + (event.key === "ArrowLeft" ? -1 : 1) + tabs.length) %
          tabs.length;
  changeTab(tabs[index].key);
  const group = event.currentTarget as HTMLElement;
  nextTick(() =>
    group.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus(),
  );
}
onMounted(() => {
  observer = new ResizeObserver(scheduleMeasure);
  if (codeBoxRef.value) observer.observe(codeBoxRef.value);
  measureOverflow();
});
watch([activeTab, height], () => nextTick(measureOverflow));
onBeforeUnmount(() => {
  alive = false;
  observer?.disconnect();
  cancelAnimationFrame(frame);
  clearTimeout(copyTimer);
});
</script>

<template>
  <section
    class="m-demo-card"
    :aria-label="title"
    :style="{ '--m-demo-collapse-height': `${height}px` }"
  >
    <div class="m-demo-card-head">
      <div class="m-demo-card-info">
        <div class="m-demo-card-title">{{ title }}</div>
        <div v-if="description" class="m-demo-card-desc">{{ description }}</div>
      </div>

      <div class="m-demo-card-tools">
        <!-- 按需多文件切换条 -->
        <div
          v-if="isMultiFile"
          class="m-file-tabs"
          role="tablist"
          :aria-label="`${title} 示例文件`"
          @keydown="onTabKey"
        >
          <button
            v-for="tab in availableTabs"
            :key="tab.key"
            class="m-file-tab"
            role="tab"
            :id="`${cardId}-${tab.key}`"
            :aria-controls="`${cardId}-panel`"
            :aria-selected="activeTab === tab.key"
            :tabindex="activeTab === tab.key ? 0 : -1"
            :class="{ active: activeTab === tab.key }"
            @click="changeTab(tab.key)"
          >
            {{ tab.label }}
          </button>
        </div>

        <!-- 小手机定位按钮 -->
        <button
          v-if="demoId"
          class="m-card-tool-btn"
          title="在手机中定位此示例"
          aria-label="在手机中定位此示例"
          @click="handleLocate"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <rect width="14" height="20" x="5" y="2" rx="2" />
            <path d="M12 18h.01" />
          </svg>
        </button>

        <!-- 一键复制 -->
        <button
          class="m-card-tool-btn"
          :class="{ copied }"
          title="复制代码"
          aria-label="复制代码"
          @click="handleCopy"
        >
          <svg
            v-if="copied"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
          <svg
            v-else
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <rect width="14" height="14" x="8" y="8" rx="2" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
          </svg>
        </button>
      </div>
    </div>

    <div
      class="m-demo-code-wrap"
      :class="{ 'is-collapsed': isOverflow && collapsed }"
    >
      <div
        ref="codeBoxRef"
        class="m-demo-code-inner"
        :id="`${cardId}-panel`"
        :role="isMultiFile ? 'tabpanel' : undefined"
        :aria-labelledby="isMultiFile ? `${cardId}-${activeTab}` : undefined"
      >
        <slot :name="activeTab" />
      </div>
      <div v-if="isOverflow && collapsed" class="m-demo-code-fade" />
      <button
        v-if="isOverflow"
        class="m-demo-code-toggle"
        :aria-expanded="!collapsed"
        :aria-controls="`${cardId}-panel`"
        @click="collapsed = !collapsed"
      >
        {{ collapsed ? "展开全部代码 ⌄" : "收起代码 ⌃" }}
      </button>
    </div>
    <span class="m-sr-only" role="status">{{ copyMessage }}</span>
  </section>
</template>
