<script setup lang="ts">
import { inject, onUnmounted, ref } from 'vue';

import { demoToastKey } from '../context';

const toast = inject(demoToastKey);
const max = 6;
const colors = ['#2563eb', '#c2410c', '#047857', '#6d28d9'];
const files = ref([
  { id: 1, color: colors[0], progress: 100 },
  { id: 2, color: colors[1], progress: 100 },
]);
const timers = new Map<number, ReturnType<typeof setInterval>>();
let nextId = 3;

function stopUpload(id: number) {
  const timer = timers.get(id);
  if (timer !== undefined) clearInterval(timer);
  timers.delete(id);
}

function addFile() {
  if (files.value.length >= max) return;
  const id = nextId++;
  files.value.push({ id, color: colors[(id - 1) % colors.length], progress: 0 });
  timers.set(
    id,
    setInterval(() => {
      const file = files.value.find((item) => item.id === id);
      if (!file) {
        stopUpload(id);
        return;
      }
      file.progress += 20;
      if (file.progress === 100) {
        stopUpload(id);
        toast?.('示例图片上传完成', 'success');
      }
    }, 180),
  );
}

function removeFile(id: number) {
  stopUpload(id);
  files.value = files.value.filter((item) => item.id !== id);
}

onUnmounted(() => timers.forEach((timer) => clearInterval(timer)));
</script>

<template>
  <h3 class="mp-sec">模拟图片上传（{{ files.length }} / {{ max }}）</h3>
  <div class="upload-grid">
    <div v-for="file in files" :key="file.id" class="upload-tile" :style="{ backgroundColor: file.color }">
      <span class="m-icon-glyph m-icon-image tile-icon" aria-hidden="true" />
      <div
        v-if="file.progress < 100"
        class="upload-overlay"
        role="progressbar"
        :aria-label="`示例图片 ${file.id} 上传进度`"
        :aria-valuenow="file.progress"
      >
        {{ file.progress }}%
      </div>
      <button type="button" class="remove-tile" :aria-label="`删除图片 ${file.id}`" @click="removeFile(file.id)">
        <span class="m-icon-glyph m-icon-x" aria-hidden="true" />
      </button>
    </div>
    <button v-if="files.length < max" type="button" class="upload-tile add-tile" @click="addFile">
      <span aria-hidden="true">+</span>
      添加图片
    </button>
  </div>
</template>

<style scoped>
.upload-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.upload-tile {
  position: relative;
  display: grid;
  place-content: center;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 10px;
  color: white;
}
.tile-icon {
  font-size: 23px;
}
.upload-overlay {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  background: rgb(0 0 0 / 52%);
  font-size: 13px;
  font-weight: 700;
}
.remove-tile {
  position: absolute;
  top: 4px;
  right: 4px;
  display: grid;
  place-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgb(0 0 0 / 60%);
  color: white;
  font-size: 12px;
}
.add-tile {
  justify-items: center;
  gap: 3px;
  border: 1px dashed var(--m-border-level-2-color);
  background: var(--m-bg-color-container);
  color: var(--m-text-color-secondary);
  font-size: 12px;
}
.add-tile span {
  font-size: 20px;
}
</style>
