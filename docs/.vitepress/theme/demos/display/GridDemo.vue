<script setup lang="ts">
import { inject, ref } from "vue";
import { demoToastKey } from "../context";
const toast = inject(demoToastKey),
  column = ref(4),
  gutter = ref(0),
  border = ref(true),
  square = ref(false),
  horizontal = ref(false),
  clickable = ref(true);
const items = [
  { icon: "house", text: "首页" },
  { icon: "compass", text: "发现" },
  { icon: "message-circle", text: "消息" },
  { icon: "user", text: "我的" },
  { icon: "gift", text: "礼物" },
  { icon: "star", text: "收藏" },
];
</script>
<template>
  <h3 class="mp-sec">列数、间距和排布</h3>
  <div class="grid-controls">
    <label
      >列数<select v-model.number="column" aria-label="列数">
        <option v-for="n in [2, 3, 4]" :key="n" :value="n">{{ n }}</option>
      </select></label
    ><label
      >间距<select v-model.number="gutter" aria-label="间距">
        <option :value="0">0</option>
        <option :value="8">8px</option>
      </select></label
    ><label><input v-model="border" type="checkbox" />边框</label
    ><label><input v-model="square" type="checkbox" />正方形</label
    ><label><input v-model="horizontal" type="checkbox" />横排</label
    ><label><input v-model="clickable" type="checkbox" />点击反馈</label>
  </div>
  <div
    class="m-grid"
    :class="{ 'm-grid--bordered': border && !gutter }"
    :style="{
      gridTemplateColumns: `repeat(${column},minmax(0,1fr))`,
      gap: `${gutter}px`,
    }"
  >
    <button
      v-for="(item, index) in items"
      :key="item.text"
      type="button"
      class="m-grid-item"
      :class="[
        `m-grid-item--${horizontal ? 'horizontal' : 'vertical'}`,
        {
          'm-grid-item--bordered': border,
          'm-grid-item--card': gutter > 0,
          'm-grid-item--square': square,
          'grid-clickable': clickable,
        },
      ]"
      @click="toast?.('点击 ' + item.text)"
    >
      <span class="m-grid-item__inner"
        ><span class="m-grid-item__icon-wrap"
          ><i
            :class="['m-icon-glyph', 'm-icon-' + item.icon]"
            aria-hidden="true"
          /><i v-if="index === 1" class="m-grid-item__dot" /><small
            v-if="index === 2"
            class="m-grid-item__badge"
            >8</small
          ></span
        ><span class="m-grid-item__body"
          ><span class="m-grid-item__text">{{ item.text }}</span></span
        ></span
      >
    </button>
  </div>
</template>
<style scoped lang="scss">
.m-grid {
  display: grid;
  width: 100%;
  box-sizing: border-box;

  &--bordered {
    border-top: 1px solid var(--m-border-color);
    border-left: 1px solid var(--m-border-color);
  }
}

.m-grid-item {
  position: relative;
  background-color: var(--m-bg-container);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px 8px;
  transition: background-color 140ms ease;

  &--bordered {
    border-right: 1px solid var(--m-border-color);
    border-bottom: 1px solid var(--m-border-color);
  }

  &--card {
    border-radius: 10px;
    &.m-grid-item--bordered {
      border: 1px solid var(--m-border-color);
    }
  }

  &--square {
    aspect-ratio: 1 / 1;
    padding: 8px;
  }

  &--hover {
    background-color: var(--m-fill-color-1);
  }

  &__inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    text-align: center;
  }

  &--horizontal &__inner {
    flex-direction: row;
    text-align: left;
    gap: 8px;
  }

  &__icon-wrap {
    position: relative;
    display: inline-flex;
    color: var(--m-text-primary);
  }

  &__dot {
    position: absolute;
    top: -2px;
    right: -3px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: var(--m-danger-color);
  }

  &__badge {
    position: absolute;
    top: -5px;
    right: -10px;
    min-width: 14px;
    height: 14px;
    padding: 0 4px;
    border-radius: 499.5px;
    background-color: var(--m-danger-color);
    color: #ffffff;
    font-size: 9px;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
  }

  &__text {
    font-size: 12px;
    font-weight: 500;
    color: var(--m-text-primary);
    line-height: 1.3;
  }

  &__desc {
    margin-top: 2px;
    font-size: 10px;
    color: var(--m-text-placeholder);
    line-height: 1.3;
  }
}

.grid-controls {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  font-size: 12px;
  margin-bottom: 16px;
}
.m-grid-item__icon-wrap {
  font-size: 24px;
}
.grid-clickable:active {
  background: var(--m-fill-color-1);
}
</style>
