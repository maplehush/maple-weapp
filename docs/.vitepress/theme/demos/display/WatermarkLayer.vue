<script setup lang="ts">
import { computed, inject, onMounted, onBeforeUnmount, ref, watch } from 'vue';
import {
  watermarkConfig,
  watermarkOpacity,
  prepareWatermark,
  paintWatermarkText,
} from '../../../../../src/common/utils/watermark';
import { demoScreenKey } from '../context';
const props = withDefaults(
  defineProps<{
    content: string | string[];
    image?: string;
    rotate?: number;
    fullPage?: boolean;
    opacity?: number;
    fontColor?: string;
  }>(),
  {
    image: '',
    rotate: -22,
    fullPage: false,
    opacity: 1,
    fontColor: 'rgba(128,128,128,.3)',
  },
);
const emit = defineEmits<{ error: [code: string] }>();
const screen = inject(demoScreenKey),
  target = computed(() => screen?.value),
  background = ref(''),
  size = ref('160px 104px');
let revision = 0,
  cleanup: (() => void) | undefined;
function render() {
  const rev = ++revision;
  cleanup?.();
  cleanup = undefined;
  background.value = '';
  const cfg = watermarkConfig(
    {
      content: props.content,
      width: 120,
      height: 64,
      gapX: 40,
      gapY: 40,
      rotate: props.rotate,
      fontSize: 14,
      fontColor: props.fontColor,
    },
    window.devicePixelRatio,
  );
  if (!props.image && !cfg.lines.length) return;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(cfg.tileW * cfg.dpr);
    canvas.height = Math.ceil(cfg.tileH * cfg.dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      emit('error', 'context-unavailable');
      return;
    }
    prepareWatermark(ctx, cfg);
    const commit = () => {
      if (rev !== revision) return;
      try {
        background.value = canvas.toDataURL('image/png');
        size.value = `${cfg.tileW}px ${cfg.tileH}px`;
      } catch {
        emit('error', 'export-failed');
      }
    };
    if (props.image) {
      const img = new Image();
      cleanup = () => {
        img.onload = null;
        img.onerror = null;
      };
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (rev !== revision) return;
        ctx.drawImage(img, -cfg.width / 2, -cfg.height / 2, cfg.width, cfg.height);
        commit();
      };
      img.onerror = () => {
        if (rev === revision) emit('error', 'image-load-failed');
      };
      img.src = props.image;
    } else {
      paintWatermarkText(ctx, cfg);
      commit();
    }
  } catch {
    emit('error', 'render-failed');
  }
}
onMounted(render);
watch(() => [props.content, props.image, props.rotate, props.fontColor], render, {
  deep: true,
  flush: 'post',
});
onBeforeUnmount(() => {
  revision++;
  cleanup?.();
});
</script>
<template>
  <div class="watermark-wrap">
    <slot /><Teleport :to="target || 'body'" :disabled="!fullPage || !target"
      ><div
        v-if="background"
        class="watermark-layer"
        :class="{ full: fullPage }"
        :style="{
          backgroundImage: `url('${background}')`,
          backgroundSize: size,
          opacity: watermarkOpacity(opacity),
        }"
        aria-hidden="true"
    /></Teleport>
  </div>
</template>
<style scoped>
.watermark-wrap {
  position: relative;
  width: 100%;
}
.watermark-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-repeat: repeat;
  z-index: 99;
}
</style>
