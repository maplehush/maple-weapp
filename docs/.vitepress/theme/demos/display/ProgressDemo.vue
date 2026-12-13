<script setup lang="ts">
import { ref } from 'vue';
const pct = ref(65);
</script>

<template>
  <h3 class="mp-sec">动态进度控制</h3>
  <div class="mp-card" style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px">
    <div
      role="progressbar"
      aria-label="演示进度"
      :aria-valuenow="pct"
      style="
        flex: 1;
        height: 8px;
        border-radius: 99px;
        background: var(--m-bg-color-secondarycontainer);
        overflow: hidden;
      "
    >
      <div
        style="height: 100%; background: var(--m-primary-color); transition: width 0.2s"
        :style="{ width: `${pct}%` }"
      />
    </div>
    <span style="font-size: 12px; font-weight: 700; min-width: 34px; text-align: right">{{ pct }}%</span>
  </div>
  <div style="display: flex; gap: 8px">
    <button
      type="button"
      class="mp-btn mp-btn--default mp-btn--sm"
      style="flex: 1"
      :disabled="pct === 0"
      @click="pct = Math.max(0, pct - 10)"
    >
      -10%
    </button>
    <button
      type="button"
      class="mp-btn mp-btn--primary mp-btn--sm"
      style="flex: 1"
      :disabled="pct === 100"
      @click="pct = Math.min(100, pct + 10)"
    >
      +10%
    </button>
  </div>
</template>
