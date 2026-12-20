<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import {
  createCountDownClock,
  countdownDisplay,
} from "../../../../../src/common/utils/count-down";
const remain = ref(61000),
  format = ref("HH:mm:ss"),
  ms = ref(false),
  done = ref(false);
const model = computed(() => countdownDisplay(remain.value, format.value));
const clock = createCountDownClock(
  (value) => (remain.value = value),
  () => (done.value = true),
);
function reset() {
  done.value = false;
  clock.reset(61000);
}
function toggle() {
  clock.setMillisecond(ms.value);
  format.value = ms.value ? "mm:ss.SSS" : "HH:mm:ss";
}
function visibility() {
  if (document.hidden) clock.hide();
  else clock.show();
}
onMounted(() => {
  clock.reset(61000);
  document.addEventListener("visibilitychange", visibility);
});
onUnmounted(() => {
  clock.dispose();
  document.removeEventListener("visibilitychange", visibility);
});
</script>
<template>
  <h3 class="mp-sec">开始 / 暂停 / 重置</h3>
  <div class="m-count-down">
    <strong class="m-count-down__text" role="timer">{{
      model.formattedTime
    }}</strong>
  </div>
  <div class="mp-wrap-row commands">
    <button type="button" class="mp-btn mp-btn--primary" @click="clock.start()">
      开始</button
    ><button
      type="button"
      class="mp-btn mp-btn--default"
      @click="clock.pause()"
    >
      暂停</button
    ><button type="button" class="mp-btn mp-btn--default" @click="reset">
      重置
    </button>
  </div>
  <label class="mp-cell"
    ><span>毫秒级显示</span
    ><input v-model="ms" type="checkbox" @change="toggle"
  /></label>
  <p v-if="done" role="status">倒计时已结束</p>
  <h3 class="mp-sec">方块与圆角风格</h3>
  <div
    v-for="theme in ['square', 'round']"
    :key="theme"
    class="m-count-down theme-row"
    :class="`m-count-down--${theme}`"
  >
    <span class="m-count-down__block">{{ model.parts.hh }}</span
    ><span class="m-count-down__sep">:</span
    ><span class="m-count-down__block">{{ model.parts.mm }}</span
    ><span class="m-count-down__sep">:</span
    ><span class="m-count-down__block">{{ model.parts.ss }}</span>
  </div>
</template>
<style scoped lang="scss">
.m-count-down {
  display: inline-flex;
  align-items: center;
  font-variant-numeric: tabular-nums;
  color: var(--m-text-primary);

  &__text {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.4;
  }

  &__block {
    min-width: 24px;
    height: 24px;
    padding: 0 5px;
    border-radius: 5px;
    background-color: var(--m-count-down-bg, var(--m-primary-color));
    color: var(--m-count-down-color, #ffffff);
    font-size: 12px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
  }

  &--round &__block {
    border-radius: 499.5px;
  }

  &__sep {
    margin: 0 4px;
    font-size: 12px;
    font-weight: 700;
    color: var(--m-count-down-sep-color, var(--m-text-secondary));
  }

  &--small {
    .m-count-down__text {
      font-size: 12px;
    }

    .m-count-down__block {
      min-width: 20px;
      height: 20px;
      font-size: 10px;
    }
  }

  &--large {
    .m-count-down__text {
      font-size: 17px;
    }

    .m-count-down__block {
      min-width: 28px;
      height: 28px;
      font-size: 14px;
    }
  }
}

.commands {
  margin: 16px 0;
}
.theme-row {
  display: flex;
  margin-top: 18px;
}
</style>
