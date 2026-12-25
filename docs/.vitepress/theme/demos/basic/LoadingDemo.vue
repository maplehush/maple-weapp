<template>
  <h3 class="m-demo-section-title">基础加载</h3>
  <div class="mp-card loading-row">
    <span class="loader mp-spin" role="status" aria-label="加载中" /><span
      class="loading-row"
      role="status"
      ><span class="loader mp-spin" aria-hidden="true" /><span>加载中...</span></span
    >
  </div>
  <h3 class="m-demo-section-title">垂直排布与自定义颜色</h3>
  <div class="mp-card loading-column" role="status">
    <span class="loader mp-spin" aria-hidden="true" /><span>正在努力加载...</span>
  </div>
</template>
<style scoped>
.loading-row {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
}
.mp-card.loading-row {
  justify-content: space-around;
  padding: 24px 12px;
}
.loading-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 24px;
  color: var(--m-primary-color);
  font-size: 12px;
}
.loader {
  display: inline-block;
  flex: none;
  width: 20px;
  height: 20px;
  border: 2px solid var(--m-border-color);
  border-top-color: var(--m-primary-color);
  border-radius: 50%;
  box-sizing: border-box;
}
</style>
