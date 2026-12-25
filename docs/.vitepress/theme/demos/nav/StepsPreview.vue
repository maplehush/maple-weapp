<script setup lang="ts">
import { ref, computed } from 'vue';
const props = defineProps<{ kind: string; current?: number }>();
const current = computed(() => props.current ?? 1),
  error = ref(props.kind === 'error'),
  vertical = ref(props.kind === 'vertical'),
  dot = ref(props.kind === 'dot');
</script>
<template>
  <div class="m-steps" :class="vertical ? 'm-steps--vertical' : 'm-steps--horizontal'">
    <button
      v-for="(title, index) in vertical
        ? ['订单已签收', '正在派件中', '包裹已揽收']
        : ['提交订单', '商家发货', '确认收货']"
      :key="title"
      type="button"
      class="m-step"
      :class="[
        `m-step--${vertical ? 'vertical' : 'horizontal'}`,
        `m-step--${dot ? 'dot' : 'default'}`,
        `m-step--${index < current ? 'finish' : index === current ? (error ? 'error' : 'process') : 'wait'}`,
        { 'm-step--last': index === 2 },
      ]"
      :aria-label="title"
      :aria-current="current === index ? 'step' : undefined"
    >
      <span class="m-step__head"
        ><span class="m-step__indicator"
          ><i v-if="dot" class="m-step__dot" /><i
            v-else-if="index < current"
            class="m-icon-glyph m-icon-check"
          /><i
            v-else-if="index === current && error"
            class="m-icon-glyph m-icon-x"
          /><span v-else>{{ index + 1 }}</span></span
        ><i v-if="index !== 2" class="m-step__line" /></span
      ><span class="m-step__body"
        ><span class="m-step__title">{{ title }}</span
        ><span class="m-step__desc">{{
          (vertical
            ? ['2026-12-21 10:30', '2026-12-21 08:15', '2026-12-20 19:00']
            : ['', '', ''])[index]
        }}</span></span
      >
    </button>
  </div>
</template>
<style scoped lang="scss">
.m-steps {
  display: flex;
  box-sizing: border-box;

  &--horizontal {
    flex-direction: row;
    align-items: flex-start;
  }

  &--vertical {
    flex-direction: column;
  }
}

:host {
  flex: 1;
  min-width: 0;
}

.m-step {
  position: relative;
  flex: 1;
  min-width: 0;
  display: flex;
  box-sizing: border-box;

  /* 水平布局 */
  &--horizontal {
    flex-direction: column;
    align-items: center;
    text-align: center;

    .m-step__head {
      position: relative;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .m-step__line {
      position: absolute;
      top: 50%;
      left: calc(50% + 14px);
      right: calc(-50% + 14px);
      height: 1px;
      background-color: var(--m-border-color);
      transform: translateY(-50%);
    }

    .m-step__body {
      margin-top: 7px;
      padding: 0 4px;
    }
  }

  /* 垂直布局 */
  &--vertical {
    flex-direction: row;
    align-items: stretch;
    padding-bottom: 18px;

    &.m-step--last {
      padding-bottom: 0;
    }

    .m-step__head {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-right: 10px;
      flex-shrink: 0;
    }

    .m-step__line {
      flex: 1;
      width: 1px;
      min-height: 18px;
      margin-top: 4px;
      background-color: var(--m-border-color);
    }

    .m-step__body {
      flex: 1;
      min-width: 0;
      padding-top: 1px;
    }
  }

  &__indicator {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 600;
    box-sizing: border-box;
    background-color: var(--m-fill-color-2);
    color: var(--m-text-secondary);
    transition: all var(--m-motion-duration-fast, 150ms) ease;
  }

  &--dot &__indicator {
    width: 12px;
    height: 12px;
    background-color: transparent;
  }

  &__dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: var(--m-border-level-2-color);
  }

  &__title {
    font-size: 13px;
    font-weight: 600;
    line-height: 1.35;
    color: var(--m-text-secondary);
  }

  &__desc {
    margin-top: 3px;
    font-size: 11px;
    line-height: 1.45;
    color: var(--m-text-placeholder);
  }

  /* 四态配色 */
  &--finish {
    .m-step__indicator {
      background-color: var(--m-primary-color-light);
      color: var(--m-primary-color);
    }

    &.m-step--dot .m-step__dot {
      background-color: var(--m-primary-color);
    }

    .m-step__line {
      background-color: var(--m-primary-color);
    }

    .m-step__title {
      color: var(--m-text-primary);
    }
  }

  &--process {
    .m-step__indicator {
      background-color: var(--m-primary-color);
      color: #ffffff;
    }

    &.m-step--dot .m-step__dot {
      width: 9px;
      height: 9px;
      background-color: var(--m-primary-color);
      box-shadow: 0 0 0 3px var(--m-primary-focus-ring);
    }

    .m-step__title {
      color: var(--m-primary-color);
    }
  }

  &--error {
    .m-step__indicator {
      background-color: var(--m-danger-bg);
      color: var(--m-danger-color);
    }

    &.m-step--dot .m-step__dot {
      background-color: var(--m-danger-color);
    }

    .m-step__title {
      color: var(--m-danger-color);
    }
  }
}

.m-step--vertical {
  width: 100%;
  flex: none;
}

.m-steps {
  margin-top: 24px;
}
.m-step__title,
.m-step__desc {
  display: block;
}
.mp-wrap-row {
  font-size: 12px;
  gap: 12px;
}
.m-step--vertical {
  text-align: left;
}
</style>
