<script setup lang="ts">
import { ref } from "vue";
const visible = ref(false),
  blur = ref(false),
  lock = ref(true);
function open(value: boolean) {
  blur.value = value;
  visible.value = true;
}
</script>
<template>
  <h3 class="mp-sec">独立遮罩与居中插槽</h3>
  <label class="mp-cell"
    ><span>lock-scroll</span><input v-model="lock" type="checkbox"
  /></label>
  <div class="mp-wrap-row">
    <button type="button" class="mp-btn mp-btn--primary" @click="open(false)">
      基础遮罩</button
    ><button type="button" class="mp-btn mp-btn--default" @click="open(true)">
      毛玻璃遮罩
    </button>
  </div>
  <p class="overlay-hint">点击背景关闭；内容区可独立处理点击。</p>
  <Transition name="overlay-demo"
    ><div
      v-if="visible"
      class="overlay-demo"
      :class="{ blur }"
      role="dialog"
      aria-label="独立遮罩"
      @click.self="visible = false"
      @wheel="
        (e) => {
          if (lock) e.preventDefault();
        }
      "
      @touchmove="
        (e) => {
          if (lock) e.preventDefault();
        }
      "
      @keydown.esc="visible = false"
    >
      <div class="overlay-card">
        <strong>居中插槽内容</strong
        ><button
          type="button"
          class="mp-btn mp-btn--primary"
          @click="visible = false"
        >
          关闭遮罩
        </button>
      </div>
    </div></Transition
  >
</template>
<style scoped>
.overlay-demo {
  position: absolute;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--m-bg-overlay);
}
.overlay-demo.blur {
  backdrop-filter: blur(8px);
}
.overlay-card {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 26px;
  border-radius: 16px;
  background: var(--m-bg-container);
  color: var(--m-text-primary);
  font-size: 15px;
}
.overlay-hint {
  margin-top: 16px;
  color: var(--m-text-secondary);
  font-size: 12px;
}
.overlay-demo-enter-active,
.overlay-demo-leave-active {
  transition: opacity 240ms;
}
.overlay-demo-enter-from,
.overlay-demo-leave-to {
  opacity: 0;
}
</style>
