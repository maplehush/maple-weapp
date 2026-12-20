<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { onContentUpdated, useRoute } from "vitepress";
interface TocItem {
  id: string;
  label: string;
  level: 2 | 3;
}
const props = defineProps<{ scrollContainerId?: string; compMode?: boolean }>();
const route = useRoute();
const items = ref<TocItem[]>([]);
const activeId = ref("");
const indicatorTop = ref(0);
const indicatorHeight = ref(18);
const popoverOpen = ref(false);
const rail = ref<HTMLElement>();
const floatWrap = ref<HTMLElement>();
let root: HTMLElement | null = null;
let headings: HTMLElement[] = [];
let observer: ResizeObserver | undefined;
let frame = 0;
let mounted = false;
function syncIndicator() {
  const link = Array.from(
    rail.value?.querySelectorAll<HTMLElement>("[data-id]") || [],
  ).find((link) => link.dataset.id === activeId.value);
  if (!link) return;
  indicatorTop.value = link.offsetTop + 3;
  indicatorHeight.value = Math.max(16, link.offsetHeight - 6);
}
function update() {
  frame = 0;
  if (!root || !headings.length) return;
  const boundary = root.getBoundingClientRect().top + 65;
  let current = headings[0].id;
  for (const heading of headings) {
    if (heading.getBoundingClientRect().top <= boundary) current = heading.id;
  }
  if (
    root.scrollHeight > root.clientHeight &&
    root.scrollTop + root.clientHeight >= root.scrollHeight - 2
  )
    current = headings[headings.length - 1].id;
  activeId.value = current;
  nextTick(syncIndicator);
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(update);
}
function jumpTo(id: string, smooth = true) {
  const heading = headings.find((heading) => heading.id === id);
  if (!root || !heading) return;
  const top =
    root.scrollTop +
    heading.getBoundingClientRect().top -
    root.getBoundingClientRect().top -
    20;
  root.scrollTo({
    top: Math.max(0, top),
    behavior:
      smooth && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "smooth"
        : "auto",
  });
  activeId.value = id;
  history.replaceState(history.state, "", `#${encodeURIComponent(id)}`);
  popoverOpen.value = false;
  nextTick(syncIndicator);
}
async function collectHeadings() {
  if (!mounted) return;
  await nextTick();
  root?.removeEventListener("scroll", schedule);
  observer?.disconnect();
  root = document.getElementById(props.scrollContainerId || "m-doc-col");
  headings = Array.from(
    root?.querySelectorAll<HTMLElement>(
      ".m-doc-article h2[id], .m-doc-article h3[id]",
    ) || [],
  );
  items.value = headings.map((heading) => ({
    id: heading.id,
    label: (heading.textContent || "").replace(/\s*#\s*$/, "").trim(),
    level: heading.tagName === "H2" ? 2 : 3,
  }));
  activeId.value = items.value[0]?.id || "";
  root?.addEventListener("scroll", schedule, { passive: true });
  if (root) {
    observer?.observe(root);
    const article = root.querySelector(".m-doc-article");
    if (article) observer?.observe(article);
  }
  let id = "";
  try {
    id = decodeURIComponent(location.hash.slice(1));
  } catch {
    /* Ignore malformed fragments. */
  }
  if (id) jumpTo(id, false);
  else if (root) root.scrollTop = 0;
  schedule();
}
function outside(event: MouseEvent) {
  if (!floatWrap.value?.contains(event.target as Node))
    popoverOpen.value = false;
}
function refreshDynamicHeadings() {
  void collectHeadings();
}
onMounted(() => {
  window.addEventListener("maple:doc-headings-change", refreshDynamicHeadings);
  mounted = true;
  observer = new ResizeObserver(schedule);
  collectHeadings();
  window.addEventListener("resize", schedule);
  document.addEventListener("click", outside);
});
onContentUpdated(collectHeadings);
watch(
  () => route.path,
  () => {
    popoverOpen.value = false;
    collectHeadings();
  },
);
onBeforeUnmount(() => {
  window.removeEventListener(
    "maple:doc-headings-change",
    refreshDynamicHeadings,
  );
  mounted = false;
  root?.removeEventListener("scroll", schedule);
  observer?.disconnect();
  cancelAnimationFrame(frame);
  window.removeEventListener("resize", schedule);
  document.removeEventListener("click", outside);
});
</script>

<template>
  <aside
    v-if="items.length"
    class="m-toc-col"
    :class="{ 'is-comp': compMode }"
    aria-label="本页目录"
  >
    <nav ref="rail" class="m-toc-rail">
      <div
        class="m-toc-indicator"
        :style="{
          transform: `translateY(${indicatorTop}px)`,
          height: `${indicatorHeight}px`,
        }"
      />
      <a
        v-for="item in items"
        :key="item.id"
        :href="`#${encodeURIComponent(item.id)}`"
        class="m-toc-link"
        :class="[`level-${item.level}`, { active: activeId === item.id }]"
        :aria-current="activeId === item.id ? 'location' : undefined"
        :data-id="item.id"
        @click.prevent="jumpTo(item.id)"
        >{{ item.label }}</a
      >
    </nav>
  </aside>
  <div
    v-if="items.length"
    ref="floatWrap"
    class="m-toc-float-wrap"
    :class="{ 'is-comp': compMode }"
    @keydown.esc="popoverOpen = false"
  >
    <button
      class="m-toc-float-btn"
      :aria-expanded="popoverOpen"
      aria-controls="m-toc-popover"
      @click="popoverOpen = !popoverOpen"
    >
      目录
    </button>
    <nav
      v-if="popoverOpen"
      id="m-toc-popover"
      class="m-toc-popover"
      aria-label="本页目录"
    >
      <div class="m-toc-pop-title">本页目录</div>
      <a
        v-for="item in items"
        :key="item.id"
        :href="`#${encodeURIComponent(item.id)}`"
        class="m-toc-link"
        :class="[`level-${item.level}`, { active: activeId === item.id }]"
        @click.prevent="jumpTo(item.id)"
        >{{ item.label }}</a
      >
    </nav>
  </div>
</template>
