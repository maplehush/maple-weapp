<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from 'vue';
import {
  createCountDownClock,
  countdownDisplay,
} from '../../../../../src/common/utils/count-down';
const regular = ref(3600000),
  custom = ref(86400000);
const display = computed(() => countdownDisplay(regular.value, 'HH:mm:ss')),
  blocks = computed(() => countdownDisplay(custom.value, 'DD 天 HH 时 mm 分 ss 秒'));
const clocks = [
  createCountDownClock(
    (value) => (regular.value = value),
    () => {},
  ),
  createCountDownClock(
    (value) => (custom.value = value),
    () => {},
  ),
];
function visibility() {
  clocks.forEach((clock) => (document.hidden ? clock.hide() : clock.show()));
}
onMounted(() => {
  clocks[0].reset(3600000, true);
  clocks[1].reset(86400000, true);
  document.addEventListener('visibilitychange', visibility);
});
onBeforeUnmount(() => {
  clocks.forEach((clock) => clock.dispose());
  document.removeEventListener('visibilitychange', visibility);
});
</script>
<template>
  <h3 class="m-demo-section-title">基础与自定义格式</h3>
  <div class="mp-card countdown-card">
    <strong role="timer" aria-label="基础倒计时">{{ display.formattedTime }}</strong>
    <div class="blocks" role="timer" aria-label="自定义倒计时">
      <template v-if="blocks.parts.showDays"
        ><b>{{ blocks.parts.dd }}</b
        ><span>天</span></template
      ><b>{{ blocks.parts.hh }}</b
      ><span>:</span><b>{{ blocks.parts.mm }}</b
      ><span>:</span><b>{{ blocks.parts.ss }}</b>
    </div>
  </div>
</template>
<style scoped>
.countdown-card {
  font-variant-numeric: tabular-nums;
}
.countdown-card > strong {
  font-size: 20px;
  font-weight: 600;
}
.blocks {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 24px;
  color: var(--m-primary-color);
  font-size: 13px;
}
.blocks b {
  padding: 5px 7px;
  background: var(--m-primary-color);
  color: #fff;
  border-radius: 8px;
  font-size: 17px;
}
</style>
