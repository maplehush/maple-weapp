<script setup lang="ts">
import { ref } from 'vue';
const count = ref(8);
</script>

<template>
  <h3 class="mp-sec">红点与数字徽标</h3>
  <div class="mp-card" style="display: flex; gap: 22px; margin-bottom: 10px">
    <div
      style="
        position: relative;
        width: 38px;
        height: 38px;
        border-radius: 9px;
        background: var(--m-bg-color-secondarycontainer);
        display: flex;
        align-items: center;
        justify-content: center;
      "
    >
      <span class="m-icon-glyph m-icon-info" aria-hidden="true" />
      <span
        style="
          position: absolute;
          top: -3px;
          right: -3px;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #ef4444;
        "
      />
    </div>
    <div
      style="
        position: relative;
        width: 38px;
        height: 38px;
        border-radius: 9px;
        background: var(--m-bg-color-secondarycontainer);
        display: flex;
        align-items: center;
        justify-content: center;
      "
    >
      <span class="m-icon-glyph m-icon-user" aria-hidden="true" />
      <span
        role="status"
        style="
          position: absolute;
          top: -6px;
          right: -8px;
          padding: 1px 6px;
          border-radius: 99px;
          background: #ef4444;
          color: #fff;
          font-size: 10px;
          font-weight: 700;
        "
      >
        {{ count > 99 ? '99+' : count }}
      </span>
    </div>
  </div>
  <div style="display: flex; gap: 8px">
    <button type="button" class="mp-btn mp-btn--primary mp-btn--sm" @click="count++">+1 计数</button>
    <button type="button" class="mp-btn mp-btn--default mp-btn--sm" @click="count = 100">设为 99+</button>
  </div>
</template>
