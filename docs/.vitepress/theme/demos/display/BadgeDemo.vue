<template>
  <h3 class="m-demo-section-title">小红点与数字角标</h3>
  <div class="mp-card badges">
    <span v-for="value in ['dot', '8', '99+', 'NEW']" :key="value" class="badge-box"
      ><i class="badge" :class="{ dot: value === 'dot' }">{{
        value === 'dot' ? '' : value
      }}</i></span
    >
  </div>
</template>
<style scoped>
.badges {
  display: flex;
  justify-content: space-around;
  padding: 28px 12px;
}
.badge-box {
  position: relative;
  display: block;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: var(--m-primary-color-light);
}
.badge {
  position: absolute;
  top: 0;
  right: 0;
  transform: translate(50%, -50%);
  min-width: 17px;
  padding: 1px 4px;
  background: var(--m-danger-color);
  border: 2px solid var(--m-bg-container);
  border-radius: 99px;
  color: white;
  font-size: 10px;
  line-height: 14px;
  text-align: center;
  font-style: normal;
  box-sizing: border-box;
}
.badge.dot {
  width: 9px;
  height: 9px;
  min-width: 0;
  padding: 0;
}
</style>
