<script setup lang="ts">
import { ref } from 'vue';
const props = defineProps<{ kind: string }>();
const value = ref(props.kind === 'readonly' ? 4.5 : 3.5),
  half = ref(props.kind === 'half' || props.kind === 'readonly'),
  disabled = ref(props.kind === 'disabled'),
  readonly = ref(props.kind === 'readonly'),
  heart = ref(props.kind === 'heart'),
  list = ref<HTMLElement>();
const texts = ['极差', '失望', '一般', '满意', '惊喜'];
let active = false;
function score(x: number) {
  if (disabled.value || readonly.value || !list.value) return;
  const rects = [...list.value.querySelectorAll<HTMLElement>('.m-rate__item')].map((el) =>
    el.getBoundingClientRect(),
  );
  let i = rects.findIndex((rect) => x <= rect.right);
  if (i < 0) i = 4;
  const rect = rects[i];
  value.value =
    i > 0 && x < rect.left
      ? i
      : half.value && x <= rect.left + rect.width / 2
        ? i + 0.5
        : i + 1;
}
function start(e: PointerEvent) {
  if (disabled.value || readonly.value) return;
  active = true;
  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  score(e.clientX);
}
</script>
<template>
  <div class="m-rate" :class="{ 'm-rate--disabled': disabled }">
    <div
      ref="list"
      class="m-rate__list"
      style="gap: 6px"
      @pointerdown="start"
      @pointermove="
        (e) => {
          if (active) score(e.clientX);
        }
      "
      @pointerup="active = false"
      @pointercancel="active = false"
    >
      <button
        v-for="index in 5"
        :key="index"
        type="button"
        class="m-rate__item"
        style="width: 22px; height: 22px"
        :aria-label="`评分 ${index}`"
        :disabled="disabled || readonly"
        @click="
          (e) => {
            if (e.detail === 0 && !disabled && !readonly) value = index;
          }
        "
      >
        <i
          :class="['m-icon-glyph', heart ? 'm-icon-heart' : 'm-icon-star']"
          style="color: var(--m-border-level-2-color)"
          aria-hidden="true"
        /><span
          v-if="value >= index || (half && value >= index - 0.5)"
          class="m-rate__active"
          :class="{ 'm-rate__active--half': value < index }"
          :style="{
            color: disabled
              ? 'var(--m-disabled-text)'
              : heart
                ? 'var(--m-danger-color)'
                : '#faad14',
          }"
          ><i
            :class="['m-icon-glyph', heart ? 'm-icon-heart' : 'm-icon-star']"
            aria-hidden="true"
        /></span>
      </button>
    </div>
    <span class="m-rate__text" role="status">{{ value }} 分</span>
  </div>
</template>
<style scoped lang="scss">
.m-rate {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  &__list {
    display: inline-flex;
    align-items: center;
  }

  &__item {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  &__active {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 100%;
    overflow: hidden;
    display: inline-flex;
    align-items: center;

    &--half {
      width: 50%;
    }
  }

  &__text {
    font-size: 13px;
    font-weight: 500;
    color: var(--m-text-secondary);
  }

  &--disabled {
    opacity: 0.72;
  }
}

.rate-options {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 12px;
  margin-bottom: 24px;
}
.m-rate__list {
  touch-action: none;
  user-select: none;
}
.m-rate__item i {
  font-size: 22px;
  flex: none;
  width: 22px;
  display: block;
}
.score-result {
  font-size: 13px;
  color: var(--m-text-secondary);
  margin-top: 14px;
}
</style>
