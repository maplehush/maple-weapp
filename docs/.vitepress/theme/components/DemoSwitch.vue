<script setup lang="ts">
import { computed, useAttrs } from 'vue';
const props = defineProps<{ modelValue: boolean; disabled?: boolean }>();
const emit = defineEmits<{ 'update:modelValue': [value: boolean]; change: [event: MouseEvent] }>();
const attrs = useAttrs();
const checked = computed(() => Boolean(props.modelValue));
function toggle(event: MouseEvent) {
  if (props.disabled) return;
  emit('update:modelValue', !checked.value);
  emit('change', event);
}
</script>
<template>
  <button type="button" role="switch" class="m-demo-switch" :class="{'is-checked': checked}" :aria-checked="checked" :aria-label="attrs['aria-label'] as string || undefined" :disabled="disabled" @click="toggle"><span class="m-demo-switch__thumb" /></button>
</template>
