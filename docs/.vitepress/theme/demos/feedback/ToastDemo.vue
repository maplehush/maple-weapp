<script setup lang="ts">
import { useData } from 'vitepress';
import { computed, inject, onUnmounted, ref } from 'vue';
import { demoScreenKey } from '../context';

type Kind = 'info' | 'success' | 'warning' | 'error' | 'loading' | 'text';
const screen = inject(demoScreenKey);
const screenElement = computed(() => screen?.value);
const { isDark } = useData();
const position = ref<'top' | 'center'>('top');
const surface = ref<'auto' | 'dark' | 'light'>('auto');
const current = ref<{
  title: string;
  kind: Kind;
  custom: boolean;
  block: boolean;
}>();
const icons: Record<Kind, string> = {
  info: 'info',
  success: 'circle-check',
  warning: 'circle-alert',
  error: 'circle-x',
  loading: 'loader-circle',
  text: '',
};
const titles: Record<Kind, string> = {
  info: '这是一条常规提示',
  success: '操作成功',
  warning: '请检查输入内容',
  error: '操作失败，请重试',
  loading: '加载中…',
  text: '操作已完成',
};
const resolvedSurface = computed(() =>
  surface.value === 'auto'
    ? position.value === 'center' || isDark.value
      ? 'dark'
      : 'light'
    : surface.value,
);
const column = computed(
  () => position.value === 'center' && current.value?.kind !== 'text',
);
let timer: ReturnType<typeof setTimeout> | undefined;
function show(kind: Kind, custom = false) {
  clearTimeout(timer);
  current.value = {
    title: custom ? '自定义主题色' : titles[kind],
    kind,
    custom,
    block: kind === 'loading',
  };
  timer = setTimeout(
    () => {
      current.value = undefined;
    },
    kind === 'loading' ? 1500 : 2200,
  );
}
onUnmounted(() => clearTimeout(timer));
</script>
<template>
  <h3 class="mp-sec">位置与表面质感</h3>
  <div class="mp-wrap-row">
    <button
      v-for="item in ['top', 'center'] as const"
      :key="item"
      type="button"
      class="mp-btn mp-btn--sm"
      :class="position === item ? 'mp-btn--primary' : 'mp-btn--default'"
      :aria-pressed="position === item"
      @click="position = item"
    >
      {{ item }}
    </button>
  </div>
  <div class="mp-wrap-row toast-controls">
    <button
      v-for="item in ['auto', 'dark', 'light'] as const"
      :key="item"
      type="button"
      class="mp-btn mp-btn--sm"
      :class="surface === item ? 'mp-btn--primary' : 'mp-btn--default'"
      :aria-pressed="surface === item"
      @click="surface = item"
    >
      {{ item }}
    </button>
  </div>
  <h3 class="mp-sec">语义提示与自定义样式</h3>
  <div class="mp-cell-group">
    <button
      v-for="item in [
        'info',
        'success',
        'warning',
        'error',
        'loading',
        'text',
      ] as Kind[]"
      :key="item"
      type="button"
      class="mp-cell is-clickable"
      @click="show(item)"
    >
      {{ item === 'text' ? '纯文字提示' : item }}
    </button>
    <button
      type="button"
      class="mp-cell is-clickable"
      @click="show('text', true)"
    >
      自定义样式
    </button>
  </div>
  <Teleport v-if="screenElement" :to="screenElement">
    <div v-if="current?.block" class="toast-demo-blocker" @touchmove.prevent />
    <Transition :name="position === 'center' ? 'toast-zoom' : 'toast-drop'">
      <div
        v-if="current"
        class="toast-demo-host"
        :class="position"
        :aria-busy="current.block"
      >
        <div
          class="toast-demo-card"
          :class="[
            resolvedSurface,
            current.kind,
            { column, custom: current.custom },
          ]"
          role="status"
        >
          <span
            v-if="icons[current.kind]"
            class="m-icon-glyph toast-demo-icon"
            :class="[
              `m-icon-${icons[current.kind]}`,
              { 'mp-spin': current.kind === 'loading' },
            ]"
            aria-hidden="true"
          />
          <span>{{ current.title }}</span>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
<style scoped>
.toast-controls {
  margin-top: 8px;
}
.toast-demo-host {
  position: absolute;
  inset: 86px 12px auto;
  z-index: 35;
  display: flex;
  justify-content: center;
  pointer-events: none;
}
.toast-demo-host.center {
  inset: 0;
  align-items: center;
}
.toast-demo-blocker {
  position: absolute;
  inset: 0;
  z-index: 34;
  touch-action: none;
}
.toast-demo-card {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  max-width: 100%;
  padding: 9px 14px;
  border-radius: 99px;
  border: 1px solid var(--m-border-color);
  font-size: 13px;
  font-weight: 600;
  box-shadow: 0 6px 16px rgb(15 23 42 / 12%);
}
.light {
  background: #fff;
  color: #1d2129;
}
.dark {
  background: rgb(20 22 26 / 88%);
  color: #fff;
  border-color: rgb(255 255 255 / 10%);
  backdrop-filter: blur(12px);
}
.column {
  flex-direction: column;
  min-width: 112px;
  max-width: 210px;
  padding: 18px;
  border-radius: 14px;
}
.toast-demo-icon {
  color: var(--m-primary-color);
}
.success .toast-demo-icon {
  color: var(--m-success-color);
}
.warning .toast-demo-icon {
  color: var(--m-warning-color);
}
.error .toast-demo-icon {
  color: var(--m-danger-color);
}
.column .toast-demo-icon {
  font-size: 26px;
}
.dark.loading .toast-demo-icon,
.dark.info .toast-demo-icon {
  color: #fff;
}
.custom {
  color: #fff;
  background: var(--m-primary-color);
  border-color: transparent;
  border-radius: 10px;
}
.toast-zoom-enter-active,
.toast-zoom-leave-active,
.toast-drop-enter-active,
.toast-drop-leave-active {
  transition: opacity 220ms ease;
}
.toast-zoom-enter-active .toast-demo-card,
.toast-zoom-leave-active .toast-demo-card,
.toast-drop-enter-active .toast-demo-card,
.toast-drop-leave-active .toast-demo-card {
  transition: transform 220ms var(--m-motion-ease-out);
}
.toast-zoom-enter-from,
.toast-zoom-leave-to,
.toast-drop-enter-from,
.toast-drop-leave-to {
  opacity: 0;
}
.toast-zoom-enter-from .toast-demo-card,
.toast-zoom-leave-to .toast-demo-card {
  transform: scale(0.85);
}
.toast-drop-enter-from .toast-demo-card,
.toast-drop-leave-to .toast-demo-card {
  transform: translateY(-14px);
}
</style>
