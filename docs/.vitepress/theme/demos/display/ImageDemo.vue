<script setup lang="ts">
import { withBase } from 'vitepress';
</script>
<template>
  <h3 class="m-demo-section-title">裁剪模式与圆角</h3>
  <div class="mp-card image-grid">
    <div>
      <img :src="withBase('/images/demos/scene-1.jpg')" alt="圆角裁剪示例" /><small
        >aspectFill</small
      >
    </div>
    <div>
      <img
        class="round"
        :src="withBase('/images/demos/scene-1.jpg')"
        alt="圆形裁剪示例"
      /><small>圆形</small>
    </div>
    <div>
      <div class="fallback" role="img" aria-label="图片加载失败">
        <i class="m-icon-glyph m-icon-image" aria-hidden="true" />
      </div>
      <small>加载失败</small>
    </div>
  </div>
</template>
<style scoped>
.image-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
img,
.fallback {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  border-radius: 8px;
  object-fit: cover;
}
.round {
  border-radius: 50%;
}
.fallback {
  display: grid;
  place-items: center;
  background: var(--m-fill-color-1);
  color: var(--m-text-placeholder);
  font-size: 24px;
}
small {
  display: block;
  text-align: center;
  margin-top: 8px;
  font-size: 10px;
  color: var(--m-text-secondary);
}
</style>
