<script setup lang="ts">
import { ref } from 'vue';
const tags = ref(['精选壁纸', '4K 原图', '极简美学', '自然光影']);
const remove = (t: string) => {
  tags.value = tags.value.filter((x) => x !== t);
};
</script>

<template>
  <h3 class="mp-sec">语义主题</h3>
  <div class="mp-wrap-row">
    <span class="mp-tag">主色</span>
    <span class="mp-tag mp-tag--solid">实心</span>
    <span class="mp-tag mp-tag--success">成功</span>
    <span class="mp-tag mp-tag--warning">警示</span>
    <span class="mp-tag mp-tag--danger">危险</span>
  </div>

  <h3 class="mp-sec">可关闭标签</h3>
  <div v-if="tags.length" class="mp-wrap-row">
    <span v-for="t in tags" :key="t" class="mp-tag mp-tag--round">
      <span>{{ t }}</span>
      <button type="button" class="tag-close" :aria-label="`关闭${t}`" @click="remove(t)">
        <span class="m-icon-glyph m-icon-x" aria-hidden="true" style="font-size: 11px" />
      </button>
    </span>
  </div>
  <p v-else class="mp-cell-meta">标签已全部关闭。</p>
</template>

<style scoped>
.tag-close {
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
}
</style>
