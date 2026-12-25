<script setup lang="ts">
import { computed, ref, watch, onBeforeUnmount } from "vue";
import {
  codeLength,
  formatCodeValue,
  codeCells,
} from "../../../../../src/common/utils/code-input";
const props = withDefaults(
  defineProps<{
    modelValue: string;
    size?: string;
    itemWidth?: string | number;
    itemHeight?: string | number;
    fontSize?: string | number;
    radius?: string | number;
    length?: number;
    formatter?: string;
    variant?: string;
    mask?: boolean | string;
    separator?: string;
    disabled?: boolean;
    system?: boolean;
    status?: string;
    label?: string;
  }>(),
  {
    size: "medium",
    itemWidth: "",
    itemHeight: "",
    fontSize: "",
    radius: "",
    length: 6,
    formatter: "none",
    variant: "outlined",
    mask: false,
    separator: "",
    disabled: false,
    system: true,
    status: "default",
    label: "验证码输入",
  },
);
const emit = defineEmits<{
  "update:modelValue": [string];
  complete: [string];
  focus: [];
  blur: [];
}>();
const value = ref(
    formatCodeValue(props.modelValue, props.formatter, props.length),
  ),
  focused = ref(false),
  input = ref<HTMLInputElement>();
const cells = computed(() =>
  codeCells(
    value.value,
    props.length,
    props.mask,
    focused.value,
    props.disabled,
    props.separator,
    0,
  ),
);
function update(raw: string, notify = false) {
  const next = formatCodeValue(raw, props.formatter, props.length),
    changed = next !== value.value;
  value.value = next;
  if (notify) emit("update:modelValue", next);
  if (changed && Array.from(next).length === codeLength(props.length))
    emit("complete", next);
  return next;
}
watch(
  () => props.modelValue,
  (value) => update(value),
);
watch(
  () => [props.length, props.formatter],
  () => {
    value.value = formatCodeValue(value.value, props.formatter, props.length);
  },
);
watch(
  () => props.disabled,
  (next) => {
    if (next) blur();
  },
);
let confirmed = false,
  tapAt = -Infinity,
  blurTimer: ReturnType<typeof setTimeout> | undefined,
  fallback: ReturnType<typeof setTimeout> | undefined;
function clearTimers() {
  clearTimeout(blurTimer);
  clearTimeout(fallback);
  blurTimer = fallback = undefined;
}
function optimistic() {
  if (props.disabled) return;
  tapAt = Date.now();
  clearTimers();
  focused.value = true;
  if (!confirmed)
    fallback = setTimeout(() => {
      if (!confirmed) focused.value = false;
    }, 800);
}
function focus() {
  if (props.disabled) return;
  clearTimers();
  focused.value = true;
  if (!confirmed) {
    confirmed = true;
    emit("focus");
  }
}
function finishBlur() {
  clearTimers();
  focused.value = false;
  if (confirmed) {
    confirmed = false;
    emit("blur");
  }
}
function handleBlur() {
  const delay = 120 - (Date.now() - tapAt);
  if (delay > 0) {
    clearTimeout(blurTimer);
    blurTimer = setTimeout(finishBlur, delay);
  } else finishBlur();
}
function blur() {
  clearTimers();
  input.value?.blur();
  finishBlur();
}
function unit(value: string | number) {
  return typeof value === "number"
    ? `${value / 2}px`
    : value.replace(/(-?\d+(?:\.\d+)?)rpx/g, (_, n) => `${Number(n) / 2}px`);
}
const cellStyle = computed(() => {
  const result: Record<string, string> = {};
  for (const [prop, token] of [
    ["itemWidth", "item-width"],
    ["itemHeight", "height"],
    ["fontSize", "font-size"],
    ["radius", "radius"],
  ] as const) {
    if (props[prop] !== "" && props[prop] !== undefined)
      result[`--m-code-input-${token}`] = unit(props[prop]);
  }
  return result;
});
watch(() => props.system, blur);
onBeforeUnmount(clearTimers);
function click() {
  if (props.disabled) return;
  if (props.system) input.value?.focus();
  else focus();
}
function entered(e: Event) {
  const target = e.target as HTMLInputElement;
  target.value = update(target.value, true);
}
defineExpose({ blur });
</script>
<template>
  <div
    class="m-code-input"
    :class="[
      `m-code-input--${variant}`,
      `m-code-input--${['small', 'medium', 'large'].includes(size) ? size : 'medium'}`,
      `m-code-input--${status}`,
      {
        'm-code-input--disabled': disabled,
        'm-code-input--compact': length > 6,
      },
    ]"
    :role="'button'"
    :tabindex="disabled ? undefined : 0"
    :aria-label="label + '格子'"
    :style="cellStyle"
    @pointerdown="optimistic"
    :aria-disabled="disabled"
    @click="click"
    @keydown.enter="click"
  >
    <input
      v-if="system && !disabled"
      ref="input"
      tabindex="-1"
      class="m-code-input__native"
      :value="value"
      type="text"
      :inputmode="formatter === 'number' ? 'numeric' : 'text'"
      autocomplete="one-time-code"
      :aria-label="label"
      @input="entered"
      @focus="focus"
      @blur="handleBlur"
    />
    <div
      class="m-code-input__cells"
      :style="{ gap: `min(8px, ${100 / (codeLength(length) * 3)}%)` }"
    >
      <template v-for="cell in cells" :key="cell.index"
        ><div
          class="m-code-input__cell"
          :class="{
            'm-code-input__cell--active': cell.active,
            'm-code-input__cell--filled': cell.filled,
          }"
        >
          <span v-if="cell.isDot" class="m-code-input__dot" /><span
            v-else-if="cell.display"
            class="m-code-input__char"
            >{{ cell.display }}</span
          ><i
            v-else-if="cell.active && !cell.filled"
            class="m-code-input__cursor"
          />
        </div>
        <span v-if="cell.showSeparatorAfter" class="m-code-input__separator">{{
          separator
        }}</span></template
      >
    </div>
  </div>
</template>

<style scoped lang="scss">
@keyframes m-code-blink {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0;
  }
}

@keyframes m-code-shake {
  0%,
  100% {
    transform: translateX(0);
  }

  20%,
  60% {
    transform: translateX(-4px);
  }

  40%,
  80% {
    transform: translateX(4px);
  }
}

.m-code-input {
  position: relative;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;

  &--small {
    --m-code-input-size-width: 36px;
    --m-code-input-size-height: 36px;
    --m-code-input-size-font: 16px;
    --m-code-input-size-radius: 6px;
  }
  &--medium {
    --m-code-input-size-width: 44px;
    --m-code-input-size-height: 44px;
    --m-code-input-size-font: 19px;
    --m-code-input-size-radius: 8px;
  }
  &--large {
    --m-code-input-size-width: 52px;
    --m-code-input-size-height: 52px;
    --m-code-input-size-font: 22px;
    --m-code-input-size-radius: 9px;
  }
  &__native {
    position: fixed;
    left: -4999.5px;
    top: -4999.5px;
    width: 0.5px;
    height: 0.5px;
    opacity: 0;
    pointer-events: none;
    color: transparent;
    caret-color: transparent;
  }

  &__cells {
    justify-content: center;
    display: flex;
    align-items: center;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }

  &__cell {
    position: relative;
    flex: 1 1 0;
    min-width: 0;
    max-width: var(
      --m-code-input-item-width,
      var(--m-code-input-size-width, 44px)
    );
    overflow: hidden;
    height: var(--m-code-input-height, var(--m-code-input-size-height, 44px));
    border-radius: var(
      --m-code-input-radius,
      var(--m-code-input-size-radius, 8px)
    );
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    transition:
      border-color 0.18s ease,
      box-shadow 0.18s ease,
      background-color 0.18s ease;
  }

  &--compact &__cell {
    height: var(
      --m-code-input-height,
      var(--m-code-input-compact-height, var(--m-code-input-size-height, 40px))
    );
    border-radius: var(
      --m-code-input-radius,
      var(--m-code-input-compact-radius, var(--m-code-input-size-radius, 6px))
    );
  }

  /* 变体 1：outlined（默认描边） */
  &--outlined &__cell {
    background-color: var(--m-code-input-bg, var(--m-bg-container, #ffffff));
    border: 1px solid var(--m-code-input-border, var(--m-border-color, #d9d9d9));

    &--active {
      border-color: var(
        --m-code-input-active-border,
        var(--m-primary-color, #1677ff)
      );
      box-shadow: 0 0 0 2px var(--m-primary-color-light, rgb(22 119 255 / 14%));
    }
  }

  /* 变体 2：filled（浅底填充） */
  &--filled &__cell {
    background-color: var(
      --m-code-input-filled-bg,
      var(--m-fill-color-1, #f3f4f6)
    );
    border: 1px solid transparent;

    &--active {
      background-color: var(--m-bg-container, #ffffff);
      border-color: var(
        --m-code-input-active-border,
        var(--m-primary-color, #1677ff)
      );
      box-shadow: 0 0 0 2px var(--m-primary-color-light, rgb(22 119 255 / 14%));
    }
  }

  /* 变体 3：underline（极简底线） */
  &--underline &__cell {
    border-radius: 0;
    background-color: transparent;
    border-bottom: 1.5px solid
      var(--m-code-input-border, var(--m-border-color, #d9d9d9));

    &--active {
      border-bottom-color: var(
        --m-code-input-active-border,
        var(--m-primary-color, #1677ff)
      );
    }
  }

  /* 错误态 */
  &--error {
    animation: m-code-shake 0.34s ease;

    .m-code-input__cell {
      border-color: var(--m-danger-color, #ef4444);
    }
  }

  /* 禁用态 */
  &--disabled &__cell {
    background-color: var(--m-disabled-bg, #f5f5f5);
    border-color: var(--m-disabled-border, #e5e7eb);
    color: var(--m-disabled-text, #bfbfbf);
    box-shadow: none;
  }

  &__char {
    font-size: var(
      --m-code-input-font-size,
      var(--m-code-input-size-font, 19px)
    );
    font-weight: 700;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    color: var(--m-code-input-color, var(--m-text-primary, #1f1f1f));
  }

  &--compact &__char {
    font-size: var(
      --m-code-input-font-size,
      var(--m-code-input-size-font, 16px)
    );
  }

  &--disabled &__char {
    color: var(--m-disabled-text, #bfbfbf);
  }

  &__dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background-color: var(--m-code-input-color, var(--m-text-primary, #1f1f1f));
  }

  &--disabled &__dot {
    background-color: var(--m-disabled-text, #bfbfbf);
  }

  &__cursor {
    width: 1.5px;
    height: 20px;
    border-radius: 1px;
    background-color: var(
      --m-code-input-cursor-color,
      var(--m-primary-color, #1677ff)
    );
    animation: m-code-blink 1s infinite steps(1);
  }

  &__separator {
    flex-shrink: 0;
    font-size: 15px;
    font-weight: 600;
    color: var(--m-text-placeholder, #9ca3af);
    padding: 0 1px;
  }
}
</style>
