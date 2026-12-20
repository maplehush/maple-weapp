<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useDocTheme } from "../composables/useDocTheme";

const { currentSkin, skins, setSkin, resetSkin, getActiveSkin } = useDocTheme();
const open = ref(false);
const wrapRef = ref<HTMLElement | null>(null);

function toggle() {
  open.value = !open.value;
}

function handleOutsideClick(e: MouseEvent) {
  if (
    open.value &&
    wrapRef.value &&
    !wrapRef.value.contains(e.target as Node)
  ) {
    open.value = false;
  }
}

onMounted(() => document.addEventListener("click", handleOutsideClick));
onBeforeUnmount(() =>
  document.removeEventListener("click", handleOutsideClick),
);
</script>

<template>
  <div ref="wrapRef" class="m-palette-wrap">
    <button
      class="m-top-icon-btn"
      :class="{ active: open }"
      title="切换主题色"
      aria-label="切换主题色"
      :aria-expanded="open"
      aria-controls="m-theme-palette"
      @keydown.esc="open = false"
      @click="toggle"
    >
      <!-- 极简油漆桶图标，底部横杠实时显示当前主题色 -->
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.9"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path
          d="m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z"
        />
        <path d="m5 2 5 5" />
        <path d="M2 13h15" />
        <path d="M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z" />
        <line
          x1="3"
          y1="22"
          x2="17"
          y2="22"
          :stroke="getActiveSkin().hex"
          stroke-width="2.6"
        />
      </svg>
    </button>

    <Transition name="m-pop">
      <div
        v-if="open"
        id="m-theme-palette"
        class="m-palette-pop"
        @keydown.esc="open = false"
      >
        <div class="m-palette-head">
          <span>主题色</span>
          <button class="m-palette-reset" @click="resetSkin">重置</button>
        </div>
        <div class="m-palette-grid">
          <button
            v-for="item in skins"
            :key="item.key"
            class="m-palette-item"
            :class="{ active: currentSkin === item.key }"
            :aria-pressed="currentSkin === item.key"
            @click="setSkin(item.key)"
          >
            <span
              class="m-palette-dot"
              :style="{ backgroundColor: item.hex }"
            />
            <span class="m-palette-label">{{ item.label }}</span>
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>
