<script setup lang="ts">
defineProps<{ status: string }>();
const emit = defineEmits<{ action: [] }>();
</script>
<template>
  <button
    type="button"
    class="m-load-more"
    :disabled="status === 'loading' || status === 'no-more'"
    @click="emit('action')"
  >
    <template v-if="status === 'loading'"
      ><span class="lm-spinner" aria-hidden="true" /><span
        class="m-load-more__text"
        >正在加载更多...</span
      ></template
    >
    <template v-else-if="status === 'no-more'"
      ><i class="m-load-more__line m-load-more__line--left" /><span
        class="m-load-more__text m-load-more__text--end"
        >没有更多内容了</span
      ><i class="m-load-more__line m-load-more__line--right"
    /></template>
    <template v-else-if="status === 'error'"
      ><span class="m-icon-glyph m-icon-refresh-cw" /><span
        class="m-load-more__text"
        >加载失败，</span
      ><span class="m-load-more__retry">点击重试</span></template
    >
    <span v-else class="m-load-more__text">上拉或点击加载更多</span>
  </button>
</template>
<style scoped lang="scss">
.m-load-more {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: var(--m-load-more-padding, 18px 12px);
  box-sizing: border-box;
  transition: opacity var(--m-motion-duration-fast, 150ms) ease;

  &--hover {
    opacity: 0.65;
  }

  &__text {
    font-size: var(--m-load-more-font-size, 13px);
    line-height: 1.4;
    color: var(--m-text-secondary);

    &--end {
      font-size: 12px;
      color: var(--m-text-placeholder);
    }
  }

  &__retry {
    margin-left: -3px;
    font-size: var(--m-load-more-font-size, 13px);
    font-weight: 500;
    color: var(--m-primary-color);
  }

  &__line {
    width: 32px;
    height: 1px;

    &--left {
      background: linear-gradient(
        90deg,
        transparent 0%,
        var(--m-border-color) 100%
      );
    }

    &--right {
      background: linear-gradient(
        90deg,
        var(--m-border-color) 0%,
        transparent 100%
      );
    }
  }
}

.m-load-more {
  width: 100%;
}
.m-load-more:not(:disabled):active {
  opacity: 0.65;
}
.lm-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid var(--m-fill-color-2);
  border-top-color: var(--m-primary-color);
  border-radius: 50%;
  animation: lm-spin 800ms linear infinite;
  box-sizing: border-box;
}
@keyframes lm-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
