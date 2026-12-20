<script setup lang="ts">
import { ref } from "vue";
const examples = ref([
  {
    title: "基础步进器",
    variant: "filled",
    shape: "square",
    value: 2,
    step: 1,
    style: "",
  },
  {
    title: "描边 · 步长 5",
    variant: "outlined",
    shape: "square",
    value: 10,
    step: 5,
    style: "",
  },
  {
    title: "三段连体",
    variant: "joined",
    shape: "square",
    value: 2,
    step: 1,
    style: "",
  },
  {
    title: "电商圆钮",
    variant: "filled",
    shape: "circle",
    value: 2,
    step: 1,
    style:
      "--m-stepper-btn-bg: transparent; --m-stepper-plus-bg: var(--m-primary-color); --m-stepper-plus-color: #fff;",
  },
  {
    title: "琥珀橙连体",
    variant: "joined",
    shape: "square",
    value: 2,
    step: 1,
    style:
      "--m-stepper-border-color: #d97706; --m-stepper-btn-color: #d97706; --m-stepper-bg: #fff7ed;",
  },
  {
    title: "翡翠绿连体",
    variant: "joined",
    shape: "square",
    value: 2,
    step: 1,
    style:
      "--m-stepper-border-color: #059669; --m-stepper-btn-color: #059669; --m-stepper-bg: #ecfdf5;",
  },
]);
function commit(example: (typeof examples.value)[number], event: Event) {
  const input = event.target as HTMLInputElement;
  const number = Number(input.value);
  example.value = Math.max(
    0,
    Math.min(50, Number.isFinite(number) ? number : 0),
  );
  input.value = String(example.value);
}
</script>
<template>
  <h3 class="mp-sec">几何加减号 · 范围 0–50</h3>
  <div class="mp-cell-group">
    <div v-for="example in examples" :key="example.title" class="mp-cell">
      <span>{{ example.title }}</span>
      <div
        :class="[
          'm-stepper',
          `m-stepper--${example.variant}`,
          `m-stepper--${example.shape}`,
        ]"
        :style="example.style"
      >
        <button
          type="button"
          class="m-stepper__btn m-stepper__btn--minus"
          :class="{ 'm-stepper__btn--disabled': example.value <= 0 }"
          :disabled="example.value <= 0"
          :aria-label="`${example.title}减少`"
          @click="example.value = Math.max(0, example.value - example.step)"
        />
        <input
          class="m-stepper__input"
          type="number"
          min="0"
          max="50"
          :step="example.step"
          :value="example.value"
          :aria-label="`${example.title}数值`"
          @change="commit(example, $event)"
        />
        <button
          type="button"
          class="m-stepper__btn m-stepper__btn--plus"
          :class="{ 'm-stepper__btn--disabled': example.value >= 50 }"
          :disabled="example.value >= 50"
          :aria-label="`${example.title}增加`"
          @click="example.value = Math.min(50, example.value + example.step)"
        />
      </div>
    </div>
  </div>
</template>
<style scoped lang="scss">
.m-stepper { width: fit-content; align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: var(--m-stepper-gap, 4px);

  &__btn {
    position: relative;
    width: var(--m-stepper-btn-size, var(--m-stepper-size, 28px));
    height: var(--m-stepper-btn-size, var(--m-stepper-size, 28px));
    border-radius: var(--m-stepper-radius, 6px);
    background-color: var(--m-stepper-btn-bg, var(--m-fill-color-2));
    color: var(--m-stepper-btn-color, var(--m-text-primary));
    box-sizing: border-box;
    flex-shrink: 0;
    transition:
      opacity 140ms ease,
      transform 140ms ease;

    /* 横线（减号与加号共用） */
    &::before {
      content: "";
      position: absolute;
      top: 50%;
      left: 50%;
      width: 11px;
      height: 1.5px;
      border-radius: 499.5px;
      background-color: currentcolor;
      transform: translate(-50%, -50%);
    }

    /* 竖线（仅加号） */
    &--plus {
      background-color: var(
        --m-stepper-plus-bg,
        var(--m-stepper-btn-bg, var(--m-fill-color-2))
      );
      color: var(
        --m-stepper-plus-color,
        var(--m-stepper-btn-color, var(--m-text-primary))
      );

      &::after {
        content: "";
        position: absolute;
        top: 50%;
        left: 50%;
        width: 1.5px;
        height: 11px;
        border-radius: 499.5px;
        background-color: currentcolor;
        transform: translate(-50%, -50%);
      }
    }

    &--hover {
      opacity: 0.72;
    }

    &--disabled {
      background-color: var(--m-disabled-bg);
      color: var(--m-disabled-text);
      border-color: var(--m-disabled-border);
    }
  }

  &__input {
    width: var(--m-stepper-input-width, 38px);
    height: var(--m-stepper-btn-size, var(--m-stepper-size, 28px));
    border-radius: var(--m-stepper-radius, 6px);
    background-color: var(--m-stepper-input-bg, var(--m-fill-color-1));
    color: var(--m-stepper-input-color, var(--m-text-primary));
    text-align: center;
    font-size: 13px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  /* 1. 三段连体一体化（variant="joined"） */
  &--joined {
    gap: 0;
    border-radius: var(--m-stepper-radius, 7px);
    border: 1px solid
      var(--m-stepper-border-color, var(--m-border-level-2-color));
    background-color: var(--m-stepper-bg, var(--m-bg-container));
    overflow: hidden;

    .m-stepper__btn {
      border-radius: 0;
      background-color: var(--m-stepper-btn-bg, transparent);
    }

    .m-stepper__input {
      border-radius: 0;
      background-color: var(--m-stepper-input-bg, transparent);
      border-left: 1px solid
        var(--m-stepper-border-color, var(--m-border-color));
      border-right: 1px solid
        var(--m-stepper-border-color, var(--m-border-color));
    }
  }

  /* 2. 圆形电商风格（shape="circle"） */
  &--circle {
    .m-stepper__btn {
      border-radius: 50%;
    }

    .m-stepper__input {
      background-color: transparent;
      width: 32px;
    }
  }
}

.m-stepper--small {
  --m-stepper-size: 23px;
}
.m-stepper--outlined .m-stepper__btn {
  border: 1px solid var(--m-stepper-border-color, var(--m-border-level-2-color));
}
.m-stepper--circle .m-stepper__btn--minus {
  border: 1px solid var(--m-stepper-border-color, var(--m-border-level-2-color));
}
.m-stepper .m-stepper__btn--plus:not(.m-stepper__btn--disabled) {
  background-color: var(
    --m-stepper-plus-bg,
    var(--m-stepper-btn-bg, var(--m-fill-color-2))
  );
}
.m-stepper .m-stepper__btn--disabled,
.m-stepper--disabled .m-stepper__input {
  background-color: var(--m-disabled-bg);
  color: var(--m-disabled-text);
  border-color: var(--m-disabled-border);
}

.m-stepper--joined .m-stepper__btn--plus:not(.m-stepper__btn--disabled) {
  background-color: var(
    --m-stepper-plus-bg,
    var(--m-stepper-btn-bg, transparent)
  );
}

.m-stepper__input {
  box-sizing: border-box;
  min-width: 0;
  padding: 0;
  border: none;
  outline: none;
  appearance: textfield;
}
.m-stepper--joined .m-stepper__input {
  border-left: 1px solid
    var(--m-stepper-border-color, var(--m-border-level-2-color));
  border-right: 1px solid
    var(--m-stepper-border-color, var(--m-border-level-2-color));
}
.m-stepper__input::-webkit-inner-spin-button {
  appearance: none;
}
.m-stepper__btn:active:not(:disabled) {
  opacity: 0.72;
}
</style>
