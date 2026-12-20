<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { circleProgress } from "../../../../../src/common/utils/progress";
const pct = ref(68);
const state = ref({
  ...circleProgress(68, 68),
  rightTransition: "none",
  leftTransition: "none",
});
watch(
  pct,
  (next, prev) => {
    state.value = circleProgress(next, prev);
  },
  { flush: "sync" },
);
const status = computed(() => (pct.value === 100 ? "success" : "default"));
</script>
<template>
  <h3 class="mp-sec">线形进度条</h3>
  <div class="mp-card">
    <div
      class="m-progress m-progress--line"
      :class="`m-progress--${status}`"
      role="progressbar"
      aria-label="线形进度"
      :aria-valuenow="pct"
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <div class="m-progress__track" style="height: 6px">
        <div class="m-progress__bar" :style="{ width: `${pct}%` }" />
      </div>
      <span class="m-progress__text">{{ pct }}%</span>
    </div>
  </div>
  <h3 class="mp-sec">环形进度条 · 双半圆过渡</h3>
  <div class="mp-card circle-demo">
    <div
      class="m-progress m-progress--circle m-progress-circle"
      :class="`m-progress--${status}`"
      role="progressbar"
      aria-label="环形进度"
      :aria-valuenow="pct"
      aria-valuemin="0"
      aria-valuemax="100"
      style="width: 88px; height: 88px; --m-progress-stroke: 6px"
    >
      <div class="m-progress-circle__track" />
      <div class="m-progress-circle__half m-progress-circle__half--right">
        <div
          class="m-progress-circle__ring m-progress-circle__ring--right"
          :style="{
            transform: `rotate(${state.rightDeg}deg)`,
            transition: state.rightTransition,
          }"
        />
      </div>
      <div class="m-progress-circle__half m-progress-circle__half--left">
        <div
          class="m-progress-circle__ring m-progress-circle__ring--left"
          :style="{
            transform: `rotate(${state.leftDeg}deg)`,
            transition: state.leftTransition,
          }"
        />
      </div>
      <span class="m-progress__circle-text">{{ pct }}%</span>
    </div>
  </div>
  <div class="progress-controls">
    <button
      type="button"
      class="mp-btn mp-btn--default mp-btn--sm"
      :disabled="pct === 0"
      @click="pct = Math.max(0, pct - 10)"
    >
      -10%
    </button>
    <button
      type="button"
      class="mp-btn mp-btn--default mp-btn--sm"
      @click="pct = 68"
    >
      重置
    </button>
    <button
      type="button"
      class="mp-btn mp-btn--primary mp-btn--sm"
      :disabled="pct === 100"
      @click="pct = Math.min(100, pct + 10)"
    >
      +10%
    </button>
  </div>
  <div class="progress-controls">
    <button
      v-for="value in [0, 25, 50, 75, 100]"
      :key="value"
      type="button"
      class="mp-btn mp-btn--default mp-btn--sm"
      @click="pct = value"
    >
      {{ value }}%
    </button>
  </div>
</template>
<style scoped lang="scss">
.m-progress {
  --m-progress-color: var(--m-primary-color, #1677ff);
  --m-progress-track-color: var(--m-fill-color-2);

  &--success {
    --m-progress-color: var(--m-success-color, #10b981);
  }

  &--warning {
    --m-progress-color: var(--m-warning-color, #f59e0b);
  }

  &--danger,
  &--error {
    --m-progress-color: var(--m-danger-color);
  }

  &--line {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
  }

  &__track {
    flex: 1;
    overflow: hidden;
    border-radius: var(--m-radius-round, 499.5px);
    background-color: var(--m-progress-track-color);
  }

  &__bar {
    height: 100%;
    border-radius: var(--m-radius-round, 499.5px);
    background-color: var(--m-progress-color);
    transition: width 300ms cubic-bezier(0.4, 0, 0.2, 1);
  }

  &__text {
    flex-shrink: 0;
    min-width: 34px;
    font-size: var(--m-font-size-s, 12px);
    font-weight: 600;
    color: var(--m-text-secondary, #52525b);
    text-align: right;
  }

  &--circle {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  &__circle-text {
    position: relative;
    z-index: 1;
    font-size: var(--m-font-size-base, 14px);
    font-weight: 700;
    color: var(--m-text-primary, #18181b);
  }
}

.m-progress__text,
.m-progress__circle-text {
  font-variant-numeric: tabular-nums;
}

.m-progress-circle {
  --m-progress-stroke: 6px;

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;

  &--success {
    --m-progress-color: var(--m-success-color);
  }

  &--warning {
    --m-progress-color: var(--m-warning-color);
  }

  &--danger {
    --m-progress-color: var(--m-danger-color);
  }

  &__track {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: var(--m-progress-stroke) solid var(--m-progress-track-color);
    box-sizing: border-box;
  }

  &__half {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 50%;
    overflow: hidden;

    &--right {
      right: 0;
    }

    &--left {
      left: 0;
    }
  }

  &__ring {
    position: absolute;
    top: 0;
    width: 200%;
    height: 100%;
    border-radius: 50%;
    border: var(--m-progress-stroke) solid var(--m-progress-color);
    box-sizing: border-box;
    will-change: transform;

    &--right {
      right: 0;
      clip-path: inset(0 0 0 50%);
      transform-origin: center;
    }

    &--left {
      left: 0;
      clip-path: inset(0 50% 0 0);
      transform-origin: center;
    }
  }

  &__text {
    position: relative;
    z-index: 1;
    font-size: 14px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: var(--m-text-primary);
  }
}

.circle-demo {
  display: flex;
  justify-content: center;
  margin-bottom: 12px;
}
.progress-controls {
  display: flex;
  gap: 8px;
  margin-top: 10px;
  flex-wrap: wrap;
}
</style>
