<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: number;
  }>(),
  {
    size: 26,
  },
);
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Maple UI Logo"
    style="display: block; flex-shrink: 0"
  >
    <rect x="8" y="6" width="14.5" height="36" rx="7.25" fill="#1677ff" />
    <rect x="26" y="6" width="14" height="14" rx="7" fill="#FA541C" />
    <rect x="26" y="23.5" width="14" height="18.5" rx="6.5" fill="#1677ff" />
  </svg>
</template>
