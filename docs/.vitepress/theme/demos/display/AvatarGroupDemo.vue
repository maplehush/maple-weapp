<script setup lang="ts">
import { computed, inject, ref } from 'vue';

import { demoToastKey } from '../context';

const toast = inject(demoToastKey);
const people = ['A', 'B', 'C', 'D', 'E'];
const colors = ['#2563eb', '#c2410c', '#047857', '#6d28d9', '#be185d'];
const max = ref(3);
const leftUp = ref(false);
const visible = computed(() => people.slice(0, max.value));
</script>

<template>
  <h3 class="mp-sec">头像溢出与叠放</h3>
  <div class="mp-card avatar-group-demo">
    <span
      v-for="(person, i) in visible"
      :key="person"
      class="group-avatar"
      :style="{
        background: colors[i],
        zIndex: leftUp ? people.length - i : i + 1,
      }"
      >{{ person }}</span
    >
    <button
      v-if="max < people.length"
      type="button"
      class="group-avatar overflow-avatar"
      :style="{ zIndex: leftUp ? 0 : people.length + 1 }"
      :aria-label="`查看其余 ${people.length - max} 位成员`"
      @click="toast?.(`还有 ${people.length - max} 位成员`)"
    >
      +{{ people.length - max }}
    </button>
  </div>
  <div class="mp-cell">
    <span>最多显示</span>
    <div class="mp-wrap-row">
      <button
        type="button"
        class="mp-btn mp-btn--default mp-btn--sm"
        aria-label="减少可见头像"
        :disabled="max <= 2"
        @click="max--"
      >
        −
      </button>
      <output aria-label="可见头像上限">{{ max }}</output>
      <button
        type="button"
        class="mp-btn mp-btn--default mp-btn--sm"
        aria-label="增加可见头像"
        :disabled="max >= 5"
        @click="max++"
      >
        +
      </button>
    </div>
  </div>
  <button
    type="button"
    class="mp-btn mp-btn--default mp-btn--sm"
    :aria-pressed="leftUp"
    @click="leftUp = !leftUp"
  >
    {{ leftUp ? 'left-up' : 'right-up' }}
  </button>
</template>

<style scoped>
.avatar-group-demo {
  display: flex;
  align-items: center;
  padding: 18px;
  margin-bottom: 12px;
}
.group-avatar {
  display: grid;
  flex: none;
  position: relative;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  box-shadow: 0 0 0 2px var(--m-bg-container);
  color: white;
  font-size: 14px;
  font-weight: 600;
}
.group-avatar + .group-avatar {
  margin-left: -8px;
}
.overflow-avatar {
  color: var(--m-primary-color);
  background: var(--m-primary-color-light);
}
</style>
