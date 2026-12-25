<script setup lang="ts">
import { inject, onUnmounted, ref } from 'vue';
import { withBase } from 'vitepress';

import { demoToastKey } from '../context';

import SelectorSheet from './SelectorSheet.vue';
const choosing = ref(false);
const toast = inject(demoToastKey);
const max = 4;
const maxSelectCount = ref(1);
const maxSize = ref(2);
const deletableWhenUploading = ref(false);
const retryable = ref(true);
const colors = ['#1677ff', '#c2410c', '#047857', '#6d28d9'];
const files = ref([
  { id: 1, color: colors[0], progress: 100, failed: false },
  { id: 2, color: colors[1], progress: 100, failed: false },
]);
const timers = new Map<number, ReturnType<typeof setInterval>>();
let nextId = 3;

function stopUpload(id: number) {
  const timer = timers.get(id);
  if (timer !== undefined) clearInterval(timer);
  timers.delete(id);
}

function startUpload(id: number) {
  const file = files.value.find((item) => item.id === id);
  if (!file) return;
  stopUpload(id);
  file.failed = false;
  file.progress = 0;
  timers.set(
    id,
    setInterval(() => {
      const current = files.value.find((item) => item.id === id);
      if (!current) {
        stopUpload(id);
        return;
      }
      current.progress = Math.min(100, current.progress + 20);
      if (current.progress === 100) {
        stopUpload(id);
        toast?.('示例图片上传完成', 'success');
      }
    }, 180),
  );
}
function addFiles(oversize = false) {
  const count = Math.min(max - files.value.length, maxSelectCount.value || max);
  if (count <= 0) return;
  const size = oversize ? 3 : 1;
  if (maxSize.value > 0 && size > maxSize.value) {
    toast?.(`文件为 ${size} MB，超过 ${maxSize.value} MB 上限`, 'error');
    return;
  }
  for (let i = 0; i < (oversize ? 1 : count); i++) {
    const id = nextId++;
    files.value.push({
      id,
      color: colors[(id - 1) % colors.length],
      progress: 0,
      failed: false,
    });
    startUpload(id);
  }
}
function retry(id: number) {
  const file = files.value.find((item) => item.id === id);
  if (retryable.value && file?.failed) startUpload(id);
}

function removeFile(id: number) {
  const file = files.value.find((item) => item.id === id);
  if (!file || (!file.failed && file.progress < 100 && !deletableWhenUploading.value))
    return;
  stopUpload(id);
  files.value = files.value.filter((item) => item.id !== id);
}

onUnmounted(() => timers.forEach((timer) => clearInterval(timer)));
</script>

<template>
  <h3 class="m-demo-section-title">基础多图上传</h3>
  <div class="upload-grid">
    <div
      v-for="file in files"
      :key="file.id"
      class="upload-tile"
      :style="{ backgroundColor: file.color }"
    >
      <img
        class="upload-image"
        :src="
          withBase(file.id % 2 ? '/images/stroll-fab.png' : '/images/share-cover.png')
        "
        :alt="'示例图片 ' + file.id"
      />
      <button
        v-if="file.failed"
        type="button"
        class="upload-overlay"
        :disabled="!retryable"
        :aria-label="`重试图片 ${file.id}`"
        @click="retry(file.id)"
      >
        {{ retryable ? '点击重试' : '上传失败' }}
      </button>
      <div
        v-else-if="file.progress < 100"
        class="upload-overlay"
        role="progressbar"
        :aria-label="`示例图片 ${file.id} 上传进度`"
        :aria-valuenow="file.progress"
      >
        {{ file.progress }}%
      </div>
      <button
        v-if="file.failed || file.progress === 100 || deletableWhenUploading"
        type="button"
        class="remove-tile"
        :aria-label="`删除图片 ${file.id}`"
        @click="removeFile(file.id)"
      >
        <span class="m-icon-glyph m-icon-x" aria-hidden="true" />
      </button>
    </div>
    <button
      v-if="files.length < max"
      type="button"
      class="upload-tile add-tile"
      @click="choosing = true"
    >
      <span aria-hidden="true">+</span>
      添加图片
    </button>
  </div>
  <SelectorSheet
    :visible="choosing"
    title="选择示例图片"
    @cancel="choosing = false"
    @confirm="
      choosing = false;
      addFiles();
    "
    ><div class="mp-card">
      <p>本地模拟选择 1 张图片，展示上传进度和失败重试。</p>
      <button
        type="button"
        class="mp-cell is-clickable"
        @click="
          choosing = false;
          addFiles();
        "
      >
        <span>从相册选择示例图片</span><span>›</span></button
      ><button
        type="button"
        class="mp-cell is-clickable"
        @click="
          choosing = false;
          addFiles(true);
        "
      >
        <span>选择超过 2 MB 的文件</span><span>›</span>
      </button>
    </div></SelectorSheet
  >
</template>

<style scoped>
.upload-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
  font-size: 12px;
}
.upload-controls label {
  display: flex;
  align-items: center;
  gap: 4px;
}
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
  z-index: 2;
  color: white;
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  background: rgb(0 0 0 / 52%);
  font-size: 13px;
  font-weight: 700;
}
.remove-tile {
  z-index: 5;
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
  background: var(--m-bg-container);
  color: var(--m-text-secondary);
  font-size: 12px;
}
.add-tile span {
  font-size: 20px;
}
</style>

<style scoped>
.upload-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
