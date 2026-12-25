<script setup lang="ts">
import { ref } from 'vue';
const checked = ref(true);
</script>
<template>
  <h3 class="m-demo-section-title">基础开关</h3>
  <label class="mp-cell"
    ><span>开启消息通知</span><DemoSwitch v-model="checked" aria-label="开启消息通知"
  /></label>
  <h3 class="m-demo-section-title">禁用与加载状态</h3>
  <div class="mp-card switch-states">
    <DemoSwitch :model-value="true" disabled aria-label="禁用开启态" /><button
      type="button"
      role="switch"
      aria-checked="true"
      aria-busy="true"
      aria-label="加载中开关"
      disabled
      class="m-demo-switch is-checked loading-switch"
    >
      <span class="m-demo-switch__thumb"><i class="mp-spin" /></span>
    </button>
  </div>
</template>
<style scoped>
.switch-states {
  display: flex;
  align-items: center;
  gap: 24px;
}
.loading-switch {
  opacity: 1;
}
.loading-switch .m-demo-switch__thumb {
  display: grid;
  place-items: center;
}
.loading-switch i {
  width: 10px;
  height: 10px;
  border: 1.5px solid var(--m-border-color);
  border-top-color: var(--m-primary-color);
  border-radius: 50%;
}
</style>
