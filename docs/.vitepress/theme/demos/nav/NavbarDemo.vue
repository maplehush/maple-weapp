<script setup lang="ts">
import { inject } from 'vue';
import { demoToastKey } from '../context';

const toast = inject(demoToastKey);
</script>

<template>
  <div class="mp-sec">居中标题 + 返回</div>
  <div class="mp-card" style="display: flex; align-items: center; justify-content: space-between; padding: 10px 12px">
    <button type="button" aria-label="返回" style="cursor: pointer" @click="toast?.('触发 bind:back')">
      <span class="m-icon-glyph m-icon-chevron-left" aria-hidden="true" />
    </button>
    <strong style="font-size: 14px">页面标题</strong>
    <span style="width: 16px" />
  </div>

  <div class="mp-sec">沉浸透明 (overlay)</div>
  <div
    style="
      height: 52px;
      padding: 0 12px;
      border-radius: 10px;
      background: linear-gradient(120deg, #1e3a8a, #2563eb);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: space-between;
    "
  >
    <button
      type="button"
      aria-label="沉浸导航返回"
      @click="toast?.('触发 bind:back')"
      style="
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: rgba(0, 0, 0, 0.28);
        display: flex;
        align-items: center;
        justify-content: center;
      "
    >
      <span class="m-icon-glyph m-icon-chevron-left" aria-hidden="true" />
    </button>
    <span style="font-size: 13px; font-weight: 600">沉浸式大图预览</span>
    <span style="width: 28px" />
  </div>
</template>
