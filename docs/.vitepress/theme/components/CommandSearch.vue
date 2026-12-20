<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useId,
  watch,
} from "vue";
import { useRouter, withBase } from "vitepress";
import { useComponentCatalog } from "../composables/useComponentCatalog";
import {
  searchRank,
  type ComponentEntry,
} from "../composables/component-search";
const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{ (event: "update:open", value: boolean): void }>();
const router = useRouter();
const { entries, totalCount } = useComponentCatalog();
const inputRef = ref<HTMLInputElement>();
const dialog = ref<HTMLDialogElement>();
const listId = useId();
const keyword = ref("");
const activeIdx = ref(0);
let previousFocus: HTMLElement | null = null;
let alive = true;
const results = computed(() =>
  entries.value
    .map((entry) => ({ entry, rank: searchRank(entry, keyword.value) }))
    .filter(({ rank }) => Number.isFinite(rank))
    .sort((a, b) => a.rank - b.rank)
    .slice(0, keyword.value.trim() ? 16 : 12)
    .map(({ entry }) => entry),
);
function close() {
  dialog.value?.close();
  emit("update:open", false);
}
function selectItem(item?: ComponentEntry) {
  if (!item) return;
  close();
  router.go(withBase(item.link));
}
function onKeydown(event: KeyboardEvent) {
  if (event.defaultPrevented || event.isComposing) return;
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (!event.repeat) {
      if (props.open) close();
      else emit("update:open", true);
    }
    return;
  }
  if (!props.open) return;
  if (event.key === "Tab") {
    const first = inputRef.value;
    const last = dialog.value?.querySelector<HTMLButtonElement>(".m-cmdk-esc");
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
    return;
  }
  if (event.key === "Escape") {
    event.preventDefault();
    close();
  } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    activeIdx.value = results.value.length
      ? (activeIdx.value +
          (event.key === "ArrowDown" ? 1 : -1) +
          results.value.length) %
        results.value.length
      : 0;
  } else if (event.key === "Enter" && event.target === inputRef.value) {
    event.preventDefault();
    selectItem(results.value[activeIdx.value]);
  }
}
watch(
  () => props.open,
  async (open) => {
    if (open) {
      previousFocus =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      keyword.value = "";
      activeIdx.value = 0;
      await nextTick();
      if (!alive || !props.open) return;
      if (dialog.value && !dialog.value.open) dialog.value.showModal();
      inputRef.value?.focus();
    } else {
      dialog.value?.close();
      await nextTick();
      if (!alive || props.open) return;
      if (previousFocus?.isConnected)
        previousFocus.focus({ preventScroll: true });
      previousFocus = null;
    }
  },
);
watch(keyword, async () => {
  activeIdx.value = 0;
  await nextTick();
  const body = dialog.value?.querySelector(".m-cmdk-body");
  if (body) body.scrollTop = 0;
});
watch(activeIdx, async () => {
  await nextTick();
  dialog.value
    ?.querySelector<HTMLElement>('[aria-selected="true"]')
    ?.scrollIntoView({ block: "nearest" });
});
onMounted(() => window.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => {
  alive = false;
  window.removeEventListener("keydown", onKeydown);
  dialog.value?.close();
});
</script>

<template>
  <Transition name="m-fade">
    <dialog
      v-if="open"
      ref="dialog"
      class="m-cmdk-backdrop"
      aria-label="组件快捷搜索"
      aria-modal="true"
      @click.self="close"
      @cancel.prevent="close"
    >
      <div class="m-cmdk-modal">
        <div class="m-cmdk-head">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref="inputRef"
            v-model="keyword"
            type="text"
            :placeholder="`搜索 ${totalCount} 个组件（如 Button / Cascader / 弹窗）...`"
            aria-label="搜索组件"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded="true"
            :aria-controls="listId"
            :aria-activedescendant="
              results.length ? `${listId}-${activeIdx}` : undefined
            "
            autocomplete="off"
            spellcheck="false"
          />
          <button
            type="button"
            class="m-cmdk-esc"
            aria-label="关闭搜索"
            @click="close"
          >
            ESC
          </button>
        </div>

        <div
          class="m-cmdk-body"
          :id="listId"
          role="listbox"
          aria-label="组件搜索结果"
        >
          <button
            v-for="(item, idx) in results"
            :key="item.link"
            class="m-cmdk-row"
            role="option"
            :id="`${listId}-${idx}`"
            :aria-selected="idx === activeIdx"
            tabindex="-1"
            @mousedown.prevent
            :class="{ active: idx === activeIdx }"
            @mouseenter="activeIdx = idx"
            @click="selectItem(item)"
          >
            <span class="m-cmdk-name">
              <strong>{{ item.en }}</strong>
              <span v-if="item.zh" class="m-cmdk-zh">{{ item.zh }}</span>
            </span>
            <span class="m-cmdk-group">{{ item.group }}</span>
          </button>

          <div v-if="results.length === 0" class="m-cmdk-empty">
            未找到与「{{ keyword }}」匹配的组件
          </div>
        </div>
        <div class="m-cmdk-footer">↑ ↓ 选择 · Enter 打开 · ESC 关闭</div>
      </div>
    </dialog>
  </Transition>
</template>
