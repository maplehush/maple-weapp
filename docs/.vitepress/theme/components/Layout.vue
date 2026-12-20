<script setup lang="ts">
import {
  computed,
  nextTick,
  onMounted,
  onBeforeUnmount,
  ref,
  watch,
} from "vue";
import MapleLogo from "./MapleLogo.vue";
import CommandSearch from "./CommandSearch.vue";
import PhoneSimulator from "./PhoneSimulator.vue";
import { useDemoBridge } from "../composables/useDemoBridge";
import { Content, useData, useRoute, withBase } from "vitepress";
import DocSidebar from "./DocSidebar.vue";
import DocToc from "./DocToc.vue";
import ThemePalette from "./ThemePalette.vue";

const { isDark, frontmatter, page } = useData();
const route = useRoute();

const sidebarOpen = ref(false);
const searchOpen = ref(false);
const appearanceMounted = ref(false);
onMounted(() => {
  appearanceMounted.value = true;
});
const demoId = computed(() =>
  typeof frontmatter.value.demoId === "string" ? frontmatter.value.demoId : "",
);
const title = computed(
  () => frontmatter.value.title || page.value.title || demoId.value,
);
const { onLocateInPhone, locateInPhone } = useDemoBridge();
let stopLocate: (() => void) | undefined;
onMounted(() => {
  stopLocate = onLocateInPhone(async (targetId) => {
    if (window.innerWidth > 1080 || previewOpen.value) return;
    openPreview();
    await nextTick();
    locateInPhone(targetId);
  });
});
onBeforeUnmount(() => stopLocate?.());
const previewDialog = ref<HTMLDialogElement>();
const previewOpen = ref(false);
function openPreview() {
  previewOpen.value = true;
  previewDialog.value?.showModal();
}
function closePreview() {
  previewDialog.value?.close();
  previewOpen.value = false;
}
function resizePreview() {
  if (window.innerWidth > 1080) closePreview();
}
onMounted(() => window.addEventListener("resize", resizePreview));
onBeforeUnmount(() => window.removeEventListener("resize", resizePreview));
watch(
  () => route.path,
  () => {
    sidebarOpen.value = false;
    searchOpen.value = false;
    closePreview();
  },
);
const isHome = computed(
  () => frontmatter.value.layout === "home" || route.path === withBase("/"),
);
const isComponentDetail = computed(() => {
  const p = route.path.replace(/\.html$/, "").replace(/\/$/, "");
  return (
    p.startsWith(withBase("/components/")) &&
    p !== withBase("/components/overview") &&
    Boolean(demoId.value)
  );
});
const isGuide = computed(() => route.path.startsWith(withBase("/guide/")));

function toggleDark() {
  isDark.value = !isDark.value;
}
</script>

<template>
  <div class="m-docs-app">
    <!-- 固定极简顶栏（56px） -->
    <header class="m-topbar">
      <div class="m-topbar-inner">
        <div class="m-topbar-left">
          <button
            v-if="!isHome"
            class="m-top-icon-btn m-menu-toggle"
            aria-label="打开文档导航"
            :aria-expanded="sidebarOpen"
            @click="sidebarOpen = !sidebarOpen"
          >
            ☰
          </button>
          <a :href="withBase('/')" class="m-brand">
            <MapleLogo :size="26" />
            <span class="m-brand-name">maple-weapp</span>
          </a>

          <nav class="m-nav-links">
            <a
              :href="withBase('/guide/quickstart')"
              class="m-nav-link"
              :class="{ active: isGuide }"
              >指南</a
            >
            <a
              :href="withBase('/components/button')"
              class="m-nav-link"
              :class="{
                active: route.path.startsWith(withBase('/components/')),
              }"
              >组件</a
            >
          </nav>
        </div>

        <div class="m-topbar-right">
          <!-- 保留 VitePress 本地全文搜索与快捷键 -->
          <button
            class="m-cmdk-trigger"
            aria-label="搜索组件"
            aria-haspopup="dialog"
            :aria-expanded="searchOpen"
            @click="searchOpen = true"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" /></svg
            ><span>搜索组件</span><kbd>⌘K</kbd>
          </button>

          <!-- 油漆桶主题色板 -->
          <ThemePalette />

          <!-- 深浅色切换 -->
          <button
            class="m-top-icon-btn"
            title="切换深浅色"
            aria-label="切换深浅色"
            :aria-pressed="appearanceMounted && isDark"
            @click="toggleDark"
          >
            <svg
              v-if="appearanceMounted && isDark"
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="12" cy="12" r="4" />
              <path
                d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
              />
            </svg>
            <svg
              v-else
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </button>

          <a
            href="https://github.com/maplehush/maple-weapp"
            target="_blank"
            rel="noreferrer"
            class="m-top-icon-btn"
            title="GitHub"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.98 10.98 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
              />
            </svg>
          </a>
        </div>
      </div>
    </header>

    <!-- 首页插槽（Step 3 升级为 Bento 首页） -->
    <main v-if="isHome" class="m-home-main">
      <Content />
    </main>

    <!-- 文档与组件四栏工作区（1720px 居中，中栏自然撑满零死白） -->
    <div v-else class="m-workspace">
      <button
        v-if="sidebarOpen"
        class="m-sidebar-backdrop"
        aria-label="关闭文档导航"
        @click="sidebarOpen = false"
      />
      <div
        class="m-sidebar-shell"
        :class="{ open: sidebarOpen }"
        @keydown.esc="sidebarOpen = false"
      >
        <DocSidebar />
      </div>

      <main id="m-doc-col" class="m-doc-col">
        <article class="vp-doc m-doc-article">
          <div v-if="page.isNotFound" class="m-not-found">
            <h1>404</h1>
            <p>页面不存在</p>
            <a :href="withBase('/components/')">返回组件总览</a>
          </div>
          <Content v-else />
        </article>
      </main>

      <DocToc scroll-container-id="m-doc-col" :comp-mode="isComponentDetail" />

      <!-- 与正文代码卡联动的手机模拟器 -->
      <aside v-if="isComponentDetail" class="m-sim-slot">
        <slot name="simulator"
          ><PhoneSimulator
            v-if="demoId"
            :key="demoId"
            :demo-id="demoId"
            :title="title"
        /></slot>
      </aside>
    </div>
    <template v-if="isComponentDetail && demoId">
      <button class="m-mobile-preview-trigger" @click="openPreview">
        预览效果
      </button>
      <dialog
        ref="previewDialog"
        class="m-mobile-preview"
        aria-label="组件演示"
        @close="previewOpen = false"
        @click.self="closePreview"
      >
        <button
          class="m-mobile-preview-close"
          aria-label="关闭预览"
          @click="closePreview"
        >
          关闭预览 ×
        </button>
        <PhoneSimulator
          v-if="previewOpen"
          :key="demoId"
          :demo-id="demoId"
          :title="title"
        />
      </dialog>
    </template>
    <CommandSearch v-model:open="searchOpen" />
  </div>
</template>
