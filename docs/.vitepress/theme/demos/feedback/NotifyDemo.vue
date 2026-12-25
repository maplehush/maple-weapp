<script setup lang="ts">
import { ref, inject, onBeforeUnmount } from 'vue';
import { demoScreenKey } from '../context';
const screen = inject(demoScreenKey),
  type = ref('primary'),
  message = ref('');
const labels: Record<string, string> = {
  primary: '主要通知',
  success: '成功通知',
  warning: '警告通知',
  danger: '危险通知',
};
let timer: ReturnType<typeof setTimeout> | undefined;
function show(value: string) {
  clearTimeout(timer);
  type.value = value;
  message.value = labels[value];
  timer = setTimeout(() => (message.value = ''), 2500);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>
<template>
  <h3 class="m-demo-section-title">不同语义类型</h3>
  <div class="mp-cell-group">
    <button
      v-for="value in ['primary', 'success', 'warning', 'danger']"
      :key="value"
      type="button"
      class="mp-cell is-clickable"
      @click="show(value)"
    >
      <span>{{ labels[value] }}</span
      ><span>›</span>
    </button>
  </div>
  <Teleport v-if="screen" :to="screen"
    ><Transition name="notify"
      ><div v-if="message" :key="type" class="notify-banner" :class="type" role="status">
        {{ message }}
      </div></Transition
    ></Teleport
  >
</template>
<style scoped>
.notify-banner {
  position: absolute;
  top: 82px;
  left: 0;
  right: 0;
  z-index: 55;
  padding: 12px 16px;
  background: var(--m-primary-color);
  color: #fff;
  font-size: 13px;
  text-align: center;
}
.notify-banner.success {
  background: var(--m-success-color);
}
.notify-banner.warning {
  background: var(--m-warning-color);
}
.notify-banner.danger {
  background: var(--m-danger-color);
}
.notify-enter-active,
.notify-leave-active {
  transition:
    opacity 220ms,
    transform 220ms var(--m-motion-ease-out);
}
.notify-enter-from,
.notify-leave-to {
  opacity: 0;
  transform: translateY(-100%);
}
</style>
