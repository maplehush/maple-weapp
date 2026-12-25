<template>
  <h3 class="m-demo-section-title">基础分割线</h3>
  <div class="mp-card"><div class="divider" role="separator" /></div>
  <h3 class="m-demo-section-title">带文案与虚线</h3>
  <div class="mp-card">
    <div class="divider" role="separator"><span>居中文本</span></div>
    <div class="divider left" role="separator"><span>左侧文本</span></div>
    <div class="divider dashed" role="separator"><span>已经到底了</span></div>
  </div>
</template>
<style scoped>
.divider {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 1px;
  margin: 18px 0;
  color: var(--m-text-secondary);
  font-size: 12px;
}
.divider:before,
.divider:after {
  content: '';
  flex: 1;
  border-top: 0.5px solid var(--m-border-color);
}
.divider.left:before {
  flex: 0.15;
}
.divider.dashed:before,
.divider.dashed:after {
  border-top-style: dashed;
}
</style>
