<script setup lang="ts">
import { ref, nextTick } from "vue";
const visible = ref(false),
  placement = ref("bottom"),
  blur = ref(false),
  application = ref(""),
  message = ref("");
const panel = ref<HTMLElement>();
let previous: HTMLElement | null = null;
async function open(direction: string, app = "") {
  previous = document.activeElement as HTMLElement;
  placement.value = direction;
  application.value = app;
  visible.value = true;
  await nextTick();
  panel.value?.focus();
}
function confirm() {
  message.value = "已触发 confirm，弹层保持打开";
}
function close(reason: string) {
  visible.value = false;
  message.value = reason;
  previous?.focus();
}
</script>
<template>
  <h3 class="mp-sec">基础五向弹出</h3>
  <label class="mp-cell"
    ><span>毛玻璃遮罩</span><input v-model="blur" type="checkbox"
  /></label>
  <div class="mp-wrap-row">
    <button
      v-for="direction in ['top', 'left', 'center', 'bottom', 'right']"
      :key="direction"
      type="button"
      class="mp-btn mp-btn--default mp-btn--sm"
      @click="open(direction)"
    >
      {{ direction }}
    </button>
  </div>
  <h3 class="mp-sec">应用示例</h3>
  <div class="mp-wrap-row">
    <button
      type="button"
      class="mp-btn mp-btn--primary"
      @click="open('bottom', 'actions')"
    >
      底部标题与操作栏</button
    ><button
      type="button"
      class="mp-btn mp-btn--default"
      @click="open('center', 'poster')"
    >
      居中海报与底部关闭钮
    </button>
  </div>
  <p class="popup-result">{{ message }}</p>
  <Transition name="layer-popup" :duration="300"
    ><div
      v-if="visible"
      class="layer-popup"
      :class="[placement, { blur }]"
      @click.self="close('overlay')"
      @keydown.esc.stop.prevent="close('escape')"
    >
      <section
        ref="panel"
        class="layer-container"
        role="dialog"
        aria-label="Popup 演示"
        tabindex="-1"
      >
        <div
          class="layer-content"
          :class="{ transparent: application === 'poster' }"
        >
          <header v-if="application === 'actions'">
            <button type="button" @click="close('cancel')">取消</button
            ><strong>内置操作栏</strong
            ><button type="button" @click="confirm">确定</button>
          </header>
          <button
            v-else-if="application !== 'poster'"
            type="button"
            class="close-top"
            aria-label="右上关闭"
            @click="close('close-btn')"
          >
            ×
          </button>
          <div v-if="application === 'poster'" class="poster-card">
            <i class="m-icon-glyph m-icon-gift" aria-hidden="true" /><strong
              >秋枫好礼</strong
            ><span>居中透明活动卡</span>
          </div>
          <div v-else class="layer-inner">
            <h4>Popup 弹出层</h4>
            <p>当前位置：{{ placement }}</p>
            <button
              type="button"
              class="mp-btn mp-btn--primary"
              @click="close('close-btn')"
            >
              关闭内容
            </button>
          </div>
        </div>
        <button
          v-if="application === 'poster'"
          type="button"
          class="close-bottom"
          aria-label="底部关闭"
          @click="close('close-btn')"
        >
          ×
        </button>
      </section>
    </div></Transition
  >
</template>
<style scoped>
.popup-result {
  font-size: 12px;
  margin-top: 12px;
  color: var(--m-text-secondary);
}
.layer-popup {
  position: absolute;
  inset: 0;
  z-index: 45;
  display: flex;
  background: var(--m-bg-overlay);
}
.layer-popup.blur {
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}
.layer-container {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  outline: none;
  transition:
    transform 300ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 220ms;
}
.layer-content {
  position: relative;
  box-sizing: border-box;
  background: var(--m-popup-bg, var(--m-bg-elevated, var(--m-bg-container)));
  box-shadow: var(--m-shadow-popup);
  color: var(--m-text-primary);
  overflow: hidden;
}
.bottom {
  align-items: flex-end;
}
.bottom .layer-content {
  border-radius: var(--m-popup-radius, var(--m-radius-xl, 16px))
    var(--m-popup-radius, var(--m-radius-xl, 16px)) 0 0;
}
.top {
  align-items: flex-start;
}
.top .layer-content {
  border-radius: 0 0 18px 18px;
}
.center {
  align-items: center;
  justify-content: center;
  padding: 0 24px;
}
.center .layer-content {
  border-radius: 14px;
}
.left {
  justify-content: flex-start;
}
.right {
  justify-content: flex-end;
}
.left .layer-container,
.right .layer-container {
  width: 80%;
  height: 100%;
}
.left .layer-content,
.right .layer-content {
  height: 100%;
}
.left .layer-content {
  border-radius: 0 14px 14px 0;
}
.right .layer-content {
  border-radius: 14px 0 0 14px;
}
.layer-content.transparent {
  background: transparent;
  box-shadow: none;
}
.layer-inner {
  padding: 40px 18px;
}
.layer-inner h4 {
  font-size: 17px;
  font-weight: 600;
}
.layer-inner p {
  margin: 14px 0;
  font-size: 13px;
  color: var(--m-text-secondary);
}
.layer-content header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid var(--m-border-color);
  font-size: 14px;
}
.layer-content header button:last-child {
  color: var(--m-primary-color);
}
.close-top {
  position: absolute;
  right: 12px;
  top: 8px;
  font-size: 25px;
}
.close-bottom {
  align-self: center;
  margin-top: 20px;
  width: 36px;
  height: 36px;
  border: 1.5px solid white;
  border-radius: 50%;
  background: rgb(0 0 0 / 28%);
  color: white;
  font-size: 26px;
  line-height: 1;
}
.poster-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  padding: 46px 20px;
  background: linear-gradient(145deg, #fb923c, #e11d48);
  color: white;
  border-radius: 18px;
}
.poster-card i {
  font-size: 44px;
}
.poster-card strong {
  font-size: 26px;
}
.poster-card span {
  font-size: 13px;
}
.layer-popup-enter-active,
.layer-popup-leave-active {
  transition: background-color 240ms ease;
}
.layer-popup-enter-from,
.layer-popup-leave-to {
  background-color: transparent;
}
.layer-popup-enter-from .layer-container,
.layer-popup-leave-to .layer-container {
  opacity: 0;
}
.bottom.layer-popup-enter-from .layer-container,
.bottom.layer-popup-leave-to .layer-container {
  transform: translateY(100%);
}
.top.layer-popup-enter-from .layer-container,
.top.layer-popup-leave-to .layer-container {
  transform: translateY(-100%);
}
.left.layer-popup-enter-from .layer-container,
.left.layer-popup-leave-to .layer-container {
  transform: translateX(-100%);
}
.right.layer-popup-enter-from .layer-container,
.right.layer-popup-leave-to .layer-container {
  transform: translateX(100%);
}
.center.layer-popup-enter-active .layer-container {
  transition-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1);
}
.center.layer-popup-enter-from .layer-container {
  transform: scale(0.84);
}
.center.layer-popup-leave-to .layer-container {
  transform: scale(0.92);
}
</style>
