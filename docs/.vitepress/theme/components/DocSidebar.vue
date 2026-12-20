<script setup lang="ts">
import { computed, ref } from "vue";
import { useData, useRoute, withBase } from "vitepress";
import { useComponentCatalog } from "../composables/useComponentCatalog";

interface SidebarItem {
  text: string;
  link?: string;
}

interface SidebarGroup {
  text: string;
  items: SidebarItem[];
}

const { theme } = useData();
const route = useRoute();
const keyword = ref("");

const { groups, totalCount } = useComponentCatalog();

const guideLinks = computed(() => {
  const sidebar = theme.value.sidebar;
  if (!sidebar || Array.isArray(sidebar) || typeof sidebar !== "object")
    return [];
  const groups = (sidebar as Record<string, SidebarGroup[]>)["/guide/"] || [];
  return groups.flatMap((group) => group.items || []);
});

const filteredGroups = computed(() => {
  const q = keyword.value.trim().toLowerCase();
  return groups.value
    .map((g) => ({
      text: g.text,
      rawCount: g.items?.length || 0,
      items: (g.items || []).filter((it) => {
        if (!q) return true;
        return (
          it.text.toLowerCase().includes(q) ||
          (it.link || "").toLowerCase().includes(q)
        );
      }),
    }))
    .filter((g) => g.items.length > 0);
});

function splitBilingual(text: string) {
  const idx = text.indexOf(" ");
  if (idx === -1) return { en: text, zh: "" };
  return { en: text.slice(0, idx), zh: text.slice(idx + 1) };
}

function isActive(link?: string) {
  if (!link) return false;
  const cleanRoute = decodeURI(route.path)
    .replace(/\.html$/, "")
    .replace(/\/$/, "");
  const cleanLink = withBase(link)
    .replace(/\.html$/, "")
    .replace(/\/$/, "");
  return cleanRoute === cleanLink;
}
</script>

<template>
  <aside class="m-sidebar" aria-label="文档导航">
    <nav
      v-if="route.path.includes('/guide/')"
      class="m-guide-links"
      aria-label="开发指南"
    >
      <a
        v-for="item in guideLinks"
        :key="item.link"
        :href="withBase(item.link || '/guide/quickstart')"
        :class="{ active: isActive(item.link) }"
        >{{ item.text }}</a
      >
    </nav>
    <div class="m-sidebar-pinned">
      <a
        :href="withBase('/components/overview')"
        class="m-sidebar-top-item"
        :class="{
          active: isActive('/components/overview') || isActive('/components/'),
        }"
      >
        <span>组件总览</span>
      </a>
      <a
        :href="withBase('/changelog')"
        class="m-sidebar-top-item"
        :class="{
          active: isActive('/changelog') || isActive('/guide/changelog'),
        }"
      >
        <span>更新日志</span>
        <span class="m-ver-pill">v1.0.0</span>
      </a>
    </div>

    <div class="m-sidebar-divider" />

    <div class="m-sidebar-search-wrap">
      <div class="m-sidebar-search">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          v-model="keyword"
          type="text"
          placeholder="搜索组件"
          aria-label="搜索组件目录"
        />
        <span class="m-sidebar-count">{{ totalCount }}</span>
      </div>
    </div>

    <nav class="m-sidebar-list" aria-label="组件导航">
      <div
        v-for="group in filteredGroups"
        :key="group.text"
        class="m-sidebar-group"
      >
        <div class="m-sidebar-group-title">
          <span>{{ group.text }}</span>
          <span>{{ keyword ? group.items.length : group.rawCount }}</span>
        </div>
        <a
          v-for="item in group.items"
          :key="item.link || item.text"
          :href="item.link ? withBase(item.link) : undefined"
          class="m-sidebar-item"
          :class="{ active: isActive(item.link) }"
        >
          <span class="m-sidebar-en">{{ splitBilingual(item.text).en }}</span>
          <span v-if="splitBilingual(item.text).zh" class="m-sidebar-zh">
            {{ splitBilingual(item.text).zh }}
          </span>
        </a>
      </div>

      <div v-if="filteredGroups.length === 0" class="m-sidebar-empty">
        未找到匹配组件
      </div>
    </nav>
  </aside>
</template>
