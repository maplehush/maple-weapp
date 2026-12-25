<script setup lang="ts">
import { ref, inject, onBeforeUnmount } from 'vue';
import { demoScreenKey } from '../context';
const screen = inject(demoScreenKey);
type Kind = 'info' | 'success' | 'warning' | 'loading';
const current = ref<{ kind: Kind; title: string; description: string }>();
const icons = {
  info: '',
  success: 'circle-check',
  warning: 'circle-alert',
  loading: 'loader-circle',
};
let timer: ReturnType<typeof setTimeout> | undefined;
function show(kind: Kind) {
  clearTimeout(timer);
  current.value = {
    kind,
    title: {
      info: '这是一条文字提示',
      success: '保存成功',
      warning: '请检查输入内容',
      loading: '加载中…',
    }[kind],
    description: kind === 'success' ? '内容已同步至云端' : '',
  };
  timer = setTimeout(() => (current.value = undefined), kind === 'loading' ? 1500 : 2000);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>
<template>
  <h3 class="m-demo-section-title">命令式调用</h3>
  <div class="mp-cell-group">
    <button
      v-for="item in [
        { kind: 'info', label: '文字提示' },
        { kind: 'success', label: '成功提示' },
        { kind: 'warning', label: '警告提示' },
        { kind: 'loading', label: '加载中提示' },
      ] as { kind: Kind; label: string }[]"
      :key="item.kind"
      type="button"
      class="mp-cell is-clickable"
      @click="show(item.kind)"
    >
      <span>{{ item.label }}</span
      ><span>›</span>
    </button>
  </div>
  <Teleport v-if="screen" :to="screen"
    ><div
      v-if="current?.kind === 'loading'"
      class="toast-blocker"
      @wheel.prevent
      @touchmove.prevent
    />
    <Transition name="toast"
      ><div v-if="current" class="toast-host">
        <div class="toast-card" :class="{ multiline: current.description }" role="status">
          <i
            v-if="icons[current.kind]"
            :class="[
              'm-icon-glyph',
              'm-icon-' + icons[current.kind],
              current.kind,
              { 'mp-spin': current.kind === 'loading' },
            ]"
            aria-hidden="true"
          />
          <div>
            <strong>{{ current.title }}</strong>
            <p v-if="current.description">{{ current.description }}</p>
          </div>
        </div>
      </div></Transition
    ></Teleport
  >
</template>
<style scoped>
.toast-host {
  position: absolute;
  top: 86px;
  left: 12px;
  right: 12px;
  z-index: 61;
  display: flex;
  justify-content: center;
  pointer-events: none;
}
.toast-card {
  display: flex;
  align-items: center;
  gap: 8px;
  max-width: 100%;
  padding: 12px 18px;
  border-radius: 99px;
  background: var(--m-bg-glass);
  backdrop-filter: blur(16px);
  border: 1px solid var(--m-border-color);
  box-shadow: var(--m-shadow-popup);
  color: var(--m-text-primary);
  font-size: 13px;
}
.toast-card.multiline {
  border-radius: 16px;
}
.toast-card strong {
  font-weight: 500;
}
.toast-card p {
  font-size: 11px;
  color: var(--m-text-secondary);
  margin-top: 4px;
}
.toast-card i {
  font-size: 20px;
}
.success {
  color: var(--m-success-color);
}
.warning {
  color: var(--m-warning-color);
}
.loading {
  color: var(--m-primary-color);
}
.toast-blocker {
  position: absolute;
  inset: 0;
  z-index: 60;
}
.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 220ms,
    transform 220ms var(--m-motion-ease-out);
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>
