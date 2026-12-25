<script setup lang="ts">
import { ref } from 'vue';
import { sliderSnap } from '../../../../../src/common/utils/slider';
const values = ref([30, 40, [20, 70], 0.3] as Array<number | number[]>),
  disabled = ref(false),
  drag = ref('');
let gesture: {
  index: number;
  thumb: number;
  left: number;
  width: number;
  original: number | number[];
} | null = null;
function positions(index: number) {
  const value = values.value[index];
  return Array.isArray(value) ? value : [value];
}
function percent(index: number, value: number) {
  return (value / (index === 3 ? 1 : 100)) * 100;
}
function start(e: PointerEvent, index: number, thumb: number) {
  if (disabled.value) return;
  const track = (e.currentTarget as HTMLElement).closest('.m-slider__track')!;
  const rect = track.getBoundingClientRect();
  const original = values.value[index];
  gesture = {
    index,
    thumb,
    left: rect.left,
    width: rect.width,
    original: Array.isArray(original) ? [...original] : original,
  };
  drag.value = index + '-' + thumb;
  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
}
function move(e: PointerEvent) {
  if (!gesture || disabled.value) return;
  const { index, thumb, left, width } = gesture,
    max = index === 3 ? 1 : 100,
    step = index === 1 ? 10 : index === 3 ? 0.1 : 1;
  const value = sliderSnap(((e.clientX - left) / width) * max, 0, max, step);
  const current = values.value[index];
  if (Array.isArray(current)) {
    current[thumb] = value;
    values.value[index] = [...current];
  } else values.value[index] = value;
}
function cancel() {
  if (gesture) values.value[gesture.index] = gesture.original;
  gesture = null;
  drag.value = '';
}
function end(e?: PointerEvent) {
  if (e && gesture) move(e);
  if (gesture) {
    const v = values.value[gesture.index];
    if (Array.isArray(v)) values.value[gesture.index] = [...v].sort((a, b) => a - b);
  }
  gesture = null;
  drag.value = '';
}
function key(e: KeyboardEvent, index: number, thumb: number) {
  if (disabled.value || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  e.preventDefault();
  const max = index === 3 ? 1 : 100,
    step = index === 1 ? 10 : index === 3 ? 0.1 : 1,
    current = positions(index),
    value = sliderSnap(
      current[thumb] + (e.key === 'ArrowRight' ? step : -step),
      0,
      max,
      step,
    );
  if (index === 2) {
    current[thumb] = value;
    values.value[index] = current.sort((a, b) => a - b);
  } else values.value[index] = value;
}
</script>
<template>
  <section v-for="(title, index) in ['基础滑块', '指定步长与禁用']" :key="title">
    <h3 class="m-demo-section-title">{{ title }}</h3>
    <div class="mp-card">
      <div
        class="m-slider"
        :class="{ 'm-slider--disabled': disabled }"
        :style="index === 1 ? '--active: var(--m-primary-color)' : ''"
      >
        <span class="m-slider__limit">0</span>
        <div class="m-slider__track">
          <div
            class="m-slider__bar"
            :style="{
              left: index === 2 ? Math.min(...positions(index)) + '%' : '0%',
              width:
                index === 2
                  ? Math.max(...positions(index)) - Math.min(...positions(index)) + '%'
                  : percent(index, positions(index)[0]) + '%',
            }"
          />
          <div
            v-for="(value, thumb) in positions(index)"
            :key="thumb"
            class="m-slider__thumb"
            role="slider"
            :tabindex="disabled ? -1 : 0"
            :aria-label="`${title} ${thumb + 1}`"
            :aria-disabled="disabled"
            :aria-valuemin="0"
            :aria-valuemax="index === 3 ? 1 : 100"
            :aria-valuenow="value"
            :style="{ left: percent(index, value) + '%' }"
            @pointerdown="(e) => start(e, index, thumb)"
            @pointermove="move"
            @pointerup="end"
            @pointercancel="cancel"
            @keydown="(e) => key(e, index, thumb)"
          >
            <span v-if="drag === index + '-' + thumb" class="m-slider__tooltip">{{
              value
            }}</span>
          </div>
        </div>
        <span class="m-slider__limit">{{ index === 3 ? 1 : 100 }}</span>
      </div>
      <p class="slider-result">当前值：{{ values[index] }}</p>
    </div>
  </section>

  <div class="mp-card">
    <div
      class="m-slider m-slider--disabled"
      role="slider"
      aria-label="禁用滑块"
      aria-disabled="true"
      aria-valuenow="60"
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <span class="m-slider__limit">0</span>
      <div class="m-slider__track">
        <div class="m-slider__bar" style="left: 0; width: 60%" />
        <span class="m-slider__thumb" style="left: 60%" />
      </div>
      <span class="m-slider__limit">100</span>
    </div>
  </div>
</template>
<style scoped lang="scss">
.m-slider {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 8px;
  box-sizing: border-box;

  &__limit {
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--m-text-secondary);
    flex-shrink: 0;
  }

  &__track {
    position: relative;
    flex: 1;
    height: 4px;
    border-radius: 499.5px;
    background-color: var(--m-fill-color-2);
  }

  &__bar {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 499.5px;
    background-color: var(--m-primary-color);
  }

  &__thumb {
    position: absolute;
    top: 50%;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background-color: #ffffff;
    border: 2px solid var(--m-primary-color);
    box-shadow: 0 2px 6px rgb(0 0 0 / 14%);
    transform: translate(-50%, -50%);
    box-sizing: border-box;
    z-index: 2;
  }

  &__tooltip {
    position: absolute;
    left: 50%;
    bottom: calc(100% + 8px);
    transform: translateX(-50%);
    padding: 3px 8px;
    border-radius: 6px;
    background-color: rgb(29 33 41 / 88%);
    color: #ffffff;
    font-size: 11px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    pointer-events: none;
  }

  &--disabled {
    opacity: 0.6;

    .m-slider__bar {
      background-color: var(--m-disabled-border);
    }

    .m-slider__thumb {
      border-color: var(--m-disabled-border);
      background-color: var(--m-disabled-bg);
      box-shadow: none;
    }
  }
}

.m-slider__thumb {
  touch-action: none;
  border-color: var(--active, var(--m-primary-color));
}
.m-slider__bar {
  background: var(--active, var(--m-primary-color));
}
.slider-result {
  font-size: 12px;
  color: var(--m-text-secondary);
}
</style>
