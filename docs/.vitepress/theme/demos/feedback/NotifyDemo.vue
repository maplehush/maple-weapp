<script setup lang="ts">
import { ref, onBeforeUnmount } from "vue";
const type = ref("primary"),
  message = ref(""),
  persistent = ref(false),
  duration = ref(2500);
let timer: ReturnType<typeof setTimeout> | undefined;
function clear() {
  clearTimeout(timer);
  message.value = "";
}
function show(value: string) {
  clear();
  type.value = value;
  message.value = "这是一条消息通知";
  const delay = Number(duration.value);
  if (!persistent.value && Number.isFinite(delay) && delay > 0)
    timer = setTimeout(clear, Math.min(delay, 60000));
}
onBeforeUnmount(clear);
</script>
<template>
  <div class="notify-demo">
    <label
      >通知时长（ms）<input
        v-model.number="duration"
        aria-label="通知时长"
        type="number"
        min="0"
        step="500" /></label
    ><label><input v-model="persistent" type="checkbox" />常驻通知</label
    ><button
      v-for="value in ['primary', 'success', 'warning', 'danger']"
      :key="value"
      @click="show(value)"
    >
      {{ value }}
    </button>
    <div v-if="message" class="banner" :class="type" role="status">
      {{ message }}<button aria-label="关闭通知" @click="clear">×</button>
    </div>
  </div>
</template>
<style scoped>
.notify-demo {
  padding: 16px;
  position: relative;
  min-height: 180px;
}
.notify-demo > button {
  padding: 10px;
  border: 1px solid var(--m-border-color);
  margin: 6px;
  border-radius: 8px;
}
.banner {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 12px;
  color: white;
  background: var(--m-primary-color);
  display: flex;
  justify-content: space-between;
  z-index: 5;
}
.success {
  background: var(--m-success-color);
}
.warning {
  background: var(--m-warning-color);
}
.danger {
  background: var(--m-danger-color);
}
</style>
