<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import { withBase } from "vitepress";
import { useComponentCatalog } from "../composables/useComponentCatalog";
import { searchRank } from "../composables/component-search";
const { groups, entries, totalCount } = useComponentCatalog();
const keyword = ref("");
const activeGroup = ref("all");
const filteredGroups = computed(() =>
  groups.value
    .filter(
      (group) =>
        activeGroup.value === "all" || activeGroup.value === group.text,
    )
    .map((group) => ({
      text: group.text,
      items: group.items.filter((item) => {
        const entry = entries.value.find((entry) => entry.link === item.link);
        return entry && Number.isFinite(searchRank(entry, keyword.value));
      }),
    }))
    .filter((group) => group.items.length),
);
const matchedCount = computed(() =>
  filteredGroups.value.reduce((count, group) => count + group.items.length, 0),
);
function getTag(link?: string) {
  const slug =
    link
      ?.replace(/\.html$/, "")
      .replace(/\/$/, "")
      .split("/")
      .pop() || "";
  return `<m-${slug}>`;
}
function resetFilters() {
  keyword.value = "";
  activeGroup.value = "all";
}
watch(filteredGroups, async () => {
  await nextTick();
  window.dispatchEvent(new Event("maple:doc-headings-change"));
});
</script>

<template>
  <div class="m-overview">
    <div class="m-overview-bar">
      <input
        v-model="keyword"
        class="m-overview-input"
        type="text"
        aria-label="筛选全部组件"
        :placeholder="`搜索全部 ${totalCount} 个组件...`"
      />
      <div class="m-overview-pills">
        <button
          class="m-ov-pill"
          :aria-pressed="activeGroup === 'all'"
          :class="{ active: activeGroup === 'all' }"
          @click="activeGroup = 'all'"
        >
          全部 ({{ totalCount }})
        </button>
        <button
          v-for="g in groups"
          :key="g.text"
          class="m-ov-pill"
          :class="{ active: activeGroup === g.text }"
          :aria-pressed="activeGroup === g.text"
          @click="activeGroup = g.text"
        >
          {{ g.text }} ({{ g.items.length }})
        </button>
      </div>
    </div>

    <p class="m-overview-matches" role="status">
      显示 {{ matchedCount }} / {{ totalCount }} 个组件
    </p>
    <div v-if="!matchedCount" class="m-overview-empty">
      <p>未找到匹配的组件</p>
      <button class="m-ov-pill" @click="resetFilters">清除筛选</button>
    </div>
    <section v-for="g in filteredGroups" :key="g.text" class="m-ov-section">
      <h2 :id="`ov-${g.text}`" class="m-ov-heading">
        {{ g.text }} <span>({{ g.items.length }})</span>
      </h2>
      <div class="m-ov-grid">
        <a
          v-for="item in g.items"
          :key="item.link"
          :href="withBase(item.link || '/components/overview')"
          class="m-ov-card"
        >
          <div class="m-ov-wire">
            <svg width="68" height="32" viewBox="0 0 68 32" fill="none">
              <rect
                x="2"
                y="4"
                width="64"
                height="24"
                rx="6"
                fill="currentColor"
                fill-opacity="0.1"
                stroke="currentColor"
                stroke-width="1.5"
              />
              <rect
                x="12"
                y="13"
                width="44"
                height="6"
                rx="3"
                fill="currentColor"
                fill-opacity="0.48"
              />
            </svg>
          </div>
          <div class="m-ov-title">{{ item.text }}</div>
          <div class="m-ov-tag">{{ getTag(item.link) }}</div>
        </a>
      </div>
    </section>
  </div>
</template>
