<script setup lang="ts">
import { nextTick, ref, watch } from "vue";
const props = withDefaults(
  defineProps<{
    visible: boolean;
    title: string;
    confirm?: boolean;
    disabled?: boolean;
  }>(),
  { confirm: true },
);
const emit = defineEmits<{ cancel: []; confirm: [] }>();
const panel = ref<HTMLElement>();
let previous: HTMLElement | null = null;
watch(
  () => props.visible,
  async (visible) => {
    if (visible) {
      previous = document.activeElement as HTMLElement;
      await nextTick();
      panel.value?.focus();
    } else previous?.focus();
  },
);
</script>
<template>
  <Transition name="selector-sheet"
    ><div
      v-if="visible"
      class="mp-overlay-mask mp-overlay-mask--bottom selector-overlay"
      @click.self="emit('cancel')"
      @keydown.esc.stop.prevent="emit('cancel')"
    >
      <section
        ref="panel"
        tabindex="-1"
        role="dialog"
        :aria-label="title"
        class="selector-panel"
      >
        <header>
          <button type="button" @click="emit('cancel')">取消</button
          ><strong>{{ title }}</strong
          ><button
            v-if="confirm"
            type="button"
            class="selector-confirm"
            :disabled="disabled"
            @click="emit('confirm')"
          >
            确定</button
          ><span v-else />
        </header>
        <slot />
      </section></div
  ></Transition>
</template>
<style scoped>
.selector-overlay {
  padding: 0;
  z-index: 40;
}
.selector-panel {
  width: 100%;
  border-radius: var(--m-popup-radius, var(--m-radius-xl, 16px))
    var(--m-popup-radius, var(--m-radius-xl, 16px)) 0 0;
  overflow: hidden;
  background: var(--m-bg-container);
  color: var(--m-text-primary);
  padding-bottom: 22px;
  max-height: 90%;
  overflow-y: auto;
  overflow-x: hidden;
  outline: none;
}
.selector-panel header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 48px;
  padding: 0 12px;
  border-bottom: 1px solid var(--m-border-color);
}
header button,
header span {
  min-width: 44px;
  font-size: 14px;
}
header strong {
  font-size: 15px;
}
header .selector-confirm {
  color: var(--m-primary-color);
}
header button:disabled {
  color: var(--m-disabled-text);
}
.selector-sheet-enter-active,
.selector-sheet-leave-active {
  transition: opacity 0.2s;
}
.selector-sheet-enter-from,
.selector-sheet-leave-to {
  opacity: 0;
}
</style>
