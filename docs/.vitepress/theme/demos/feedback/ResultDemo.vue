<script setup lang="ts">
import { computed, inject, ref } from "vue";
import { RESULT_PRESETS } from "../../../../../example/pages/shared/experience";
import { demoToastKey } from "../context";
const index = ref(0),
  customIcon = ref(false),
  current = computed(() => RESULT_PRESETS[index.value]);
const toast = inject(demoToastKey);
const icons: Record<string, string> = {
  success: "circle-check",
  error: "circle-x",
  warning: "circle-alert",
  info: "info",
  waiting: "clock",
};
</script>
<template>
  <div class="result-tabs">
    <button
      v-for="(item, i) in RESULT_PRESETS"
      :key="item.value"
      class="mp-btn mp-btn--sm"
      :class="index === i ? 'mp-btn--primary' : 'mp-btn--default'"
      :aria-pressed="index === i"
      @click="index = i"
    >
      {{ item.label }}
    </button>
  </div>
  <label class="mp-cell"
    >自定义图标<input v-model="customIcon" type="checkbox"
  /></label>
  <div class="m-result" :class="`m-result--${current.status}`">
    <div class="m-result__badge">
      <i
        :class="`m-icon-glyph m-icon-${customIcon ? 'sparkles' : icons[current.status]}`"
        aria-hidden="true"
      />
    </div>
    <h2 class="m-result__title">{{ current.title }}</h2>
    <p class="m-result__desc">{{ current.description }}</p>
    <div class="m-result__actions">
      <button class="primary" @click="toast?.('主要操作')">主要操作</button
      ><button class="secondary" @click="toast?.('返回')">返回</button>
    </div>
  </div>
</template>
<style scoped lang="scss">
.result-tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.m-result {
  width: 100%;
  padding: 32px 24px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  box-sizing: border-box;

  &__visual {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__image {
    width: 84px;
    height: 84px;
    display: block;
  }

  /* maple-weapp 标志性柔光圆角方徽标 */
  &__badge {
    font-size: 34px;
    width: 64px;
    height: 64px;
    border-radius: 18px;
    border: 1px solid transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
  }

  &--info &__badge,
  &--waiting &__badge {
    background-color: rgb(var(--m-primary-rgb, 37 99 235) / 10%);
    border-color: rgb(var(--m-primary-rgb, 37 99 235) / 18%);
    color: var(--m-primary-color, #2563eb);
  }

  &--success &__badge {
    background-color: rgb(var(--m-success-rgb, 16 185 129) / 10%);
    border-color: rgb(var(--m-success-rgb, 16 185 129) / 18%);
    color: var(--m-success-color, #10b981);
  }

  &--warning &__badge {
    background-color: rgb(var(--m-warning-rgb, 245 158 11) / 12%);
    border-color: rgb(var(--m-warning-rgb, 245 158 11) / 22%);
    color: var(--m-warning-color, #f59e0b);
  }

  &--error &__badge {
    background-color: rgb(var(--m-danger-rgb, 239 68 68) / 10%);
    border-color: rgb(var(--m-danger-rgb, 239 68 68) / 18%);
    color: var(--m-danger-color, #ef4444);
  }

  &__title {
    margin-top: 16px;
    font-size: 19px;
    font-weight: 700;
    line-height: 1.35;
    color: var(--m-text-primary, #18181b);
  }

  &__desc {
    margin-top: 7px;
    max-width: 280px;
    font-size: 13px;
    line-height: 1.6;
    color: var(--m-text-secondary, #71717a);
  }

  &__extra {
    width: 100%;
    margin-top: 14px;

    &:empty {
      display: none;
    }
  }

  &__actions {
    width: 100%;
    margin-top: 22px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__actions-slot {
    width: 100%;
    margin-top: 22px;

    &:empty {
      display: none;
    }
  }
}

.m-result {
  &__actions button {
    display: block;
    width: 100%;
    padding: 10px;
    border: 1px solid var(--m-primary-color);
    border-radius: 8px;
  }
  .primary {
    background: var(--m-primary-color);
    color: white;
  }
  .secondary {
    color: var(--m-primary-color);
  }
}
</style>
