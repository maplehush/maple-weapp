<script setup lang="ts">
import { computed } from "vue";
import {
  calendarMonth,
  type CalendarConfig,
} from "../../../../../src/common/utils/calendar";
const props = defineProps<{
  year: number;
  month: number;
  selection: number[];
  config: CalendarConfig;
}>();
const emit = defineEmits<{ select: [number]; month: [number, number] }>();
const model = computed(() =>
  calendarMonth(props.year, props.month, props.selection, props.config),
);
function move(delta: number) {
  let month = props.month + delta,
    year = props.year;
  if (month < 1) {
    month = 12;
    year--;
  }
  if (month > 12) {
    month = 1;
    year++;
  }
  emit("month", year, month);
}
</script>
<template>
  <div class="m-calendar">
    <div class="m-calendar__nav">
      <button
        type="button"
        class="m-calendar__nav-btn"
        :disabled="!model.canPrev"
        aria-label="上个月"
        @click="move(-1)"
      >
        <i class="m-icon-glyph m-icon-chevron-left" /></button
      ><strong class="m-calendar__month">{{ model.monthTitle }}</strong
      ><button
        type="button"
        class="m-calendar__nav-btn"
        :disabled="!model.canNext"
        aria-label="下个月"
        @click="move(1)"
      >
        <i class="m-icon-glyph m-icon-chevron-right" />
      </button>
    </div>
    <div class="m-calendar__weekdays">
      <span
        v-for="day in model.weekdays"
        :key="day"
        class="m-calendar__weekday"
        >{{ day }}</span
      >
    </div>
    <div class="m-calendar__grid">
      <button
        v-for="cell in model.days"
        :key="cell.key"
        type="button"
        class="m-calendar__cell"
        :class="[
          `m-calendar__cell--${cell.state}`,
          {
            'm-calendar__cell--disabled': cell.disabled,
            'm-calendar__cell--today': cell.isToday,
          },
        ]"
        :disabled="cell.disabled"
        :aria-label="cell.empty ? undefined : cell.key"
        :aria-pressed="cell.state !== 'normal'"
        @click="emit('select', cell.timestamp)"
      >
        <template v-if="!cell.empty"
          ><span class="m-calendar__day">{{ cell.day }}</span
          ><small v-if="cell.bottomText" class="m-calendar__bottom">{{
            cell.bottomText
          }}</small></template
        >
      </button>
    </div>
  </div>
</template>
<style scoped lang="scss">
.m-calendar {
  background-color: var(--m-bg-container);
  color: var(--m-text-primary);
  box-sizing: border-box;

  &__header {
    position: relative;
    height: 46px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__title {
    font-size: 16px;
    font-weight: 600;
    color: var(--m-text-primary);
  }

  &__close {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--m-text-secondary);
  }

  &__nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 4px 14px 8px;
  }

  &__nav-btn {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--m-text-secondary);

    &--hover {
      background-color: var(--m-fill-color-2);
    }
  }

  &__month {
    font-size: 15px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: var(--m-text-primary);
  }

  &__weekdays {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    padding: 4px 8px 6px;
    border-bottom: 1px solid var(--m-border-color);
  }

  &__weekday {
    text-align: center;
    font-size: 12px;
    color: var(--m-text-placeholder);
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    row-gap: 4px;
    padding: 8px 8px 12px;
  }

  &__cell {
    height: 46px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    position: relative;
    transition:
      background-color 140ms ease,
      color 140ms ease;

    &--today {
      color: var(--m-primary-color);
    }

    &--selected,
    &--start,
    &--end {
      background-color: var(--m-primary-color);
      color: #ffffff;
    }

    &--start {
      border-radius: 8px 0 0 8px;
    }

    &--end {
      border-radius: 0 8px 8px 0;
    }

    &--middle {
      border-radius: 0;
      background-color: var(--m-primary-color-light);
      color: var(--m-primary-color);
    }

    &--disabled {
      color: var(--m-disabled-text);
      background-color: transparent;
    }
  }

  &__day {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.2;
    font-variant-numeric: tabular-nums;
  }

  &__bottom {
    margin-top: 2px;
    font-size: 9px;
    line-height: 1;
    opacity: 0.85;
  }

  &__footer {
    padding: 6px 16px 12px;
  }
}

.m-calendar__nav-btn--disabled {
  color: var(--m-disabled-text);
}
.m-calendar__bottom {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.m-calendar__nav-btn:disabled {
  color: var(--m-disabled-text);
}
</style>
