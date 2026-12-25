<template>
  <h3 class="m-demo-section-title">基础与语义状态</h3>
  <div class="mp-card">
    <div
      v-for="item in [
        { value: 65, status: 'normal' },
        { value: 100, status: 'success' },
        { value: 40, status: 'error' },
      ]"
      :key="item.status"
      class="progress-row"
    >
      <div
        class="track"
        role="progressbar"
        :aria-label="
          item.status === 'normal'
            ? '进行中'
            : item.status === 'success'
              ? '成功'
              : '异常'
        "
        :aria-valuenow="item.value"
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <i :class="item.status" :style="{ width: item.value + '%' }" />
      </div>
      <span>{{ item.value }}%</span>
    </div>
  </div>
</template>
<style scoped>
.progress-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 16px 0;
  font-size: 12px;
  color: var(--m-text-secondary);
}
.track {
  height: 6px;
  border-radius: 99px;
  background: var(--m-fill-color-2);
  overflow: hidden;
  flex: 1;
}
.track i {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--m-primary-color);
}
.track i.success {
  background: var(--m-success-color);
}
.track i.error {
  background: var(--m-danger-color);
}
.progress-row > span {
  width: 35px;
  text-align: right;
}
</style>
