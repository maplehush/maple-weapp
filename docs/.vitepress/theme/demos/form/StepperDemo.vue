<script setup lang="ts">
import { ref } from 'vue';
const count = ref(2);
const stepVal = ref(10);
</script>

<template>
  <h3 class="mp-sec">基础步进器 (1 ~ 10)</h3>
  <div class="mp-cell-group">
    <div class="mp-cell">
      <span>购买数量</span>
      <div style="display: flex; align-items: center; gap: 8px">
        <button
          type="button"
          class="mp-btn mp-btn--default mp-btn--sm"
          style="width: 28px; padding: 0"
          :disabled="count <= 1"
          aria-label="购买数量减一"
          @click="count--"
        >
          -
        </button>
        <span style="min-width: 22px; text-align: center; font-weight: 700" aria-live="polite">{{ count }}</span>
        <button
          type="button"
          class="mp-btn mp-btn--default mp-btn--sm"
          style="width: 28px; padding: 0"
          :disabled="count >= 10"
          aria-label="购买数量加一"
          @click="count++"
        >
          +
        </button>
      </div>
    </div>
    <div class="mp-cell">
      <span>步长 step=5</span>
      <div style="display: flex; align-items: center; gap: 8px">
        <button
          type="button"
          class="mp-btn mp-btn--default mp-btn--sm"
          style="width: 28px; padding: 0"
          :disabled="stepVal <= 0"
          aria-label="减少五"
          @click="stepVal -= 5"
        >
          -
        </button>
        <span style="min-width: 26px; text-align: center; font-weight: 700" aria-live="polite">{{ stepVal }}</span>
        <button
          type="button"
          class="mp-btn mp-btn--default mp-btn--sm"
          style="width: 28px; padding: 0"
          :disabled="stepVal >= 50"
          aria-label="增加五"
          @click="stepVal += 5"
        >
          +
        </button>
      </div>
    </div>
  </div>
</template>
