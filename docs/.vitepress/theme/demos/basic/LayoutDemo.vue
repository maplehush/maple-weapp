<template>
  <h3 class="m-demo-section-title">基础栅格</h3>
  <div class="mp-card">
    <div
      v-for="spans in [[24], [12, 12], [8, 8, 8]]"
      :key="spans.join()"
      class="layout-row"
    >
      <div
        v-for="(span, index) in spans"
        :key="index"
        class="layout-col"
        :style="{ flexBasis: (span / 24) * 100 + '%' }"
      >
        <div class="layout-cell" :class="{ strong: index % 2 === 1 }">
          {{ 'span: ' + span }}
        </div>
      </div>
    </div>
  </div>
  <h3 class="m-demo-section-title">列间距与偏移</h3>
  <div class="mp-card">
    <div class="layout-row gutter">
      <div v-for="n in 3" :key="n" class="layout-col" style="flex-basis: 33.3333%">
        <div class="layout-cell" :class="{ strong: n === 2 }">span: 8</div>
      </div>
    </div>
    <div class="layout-row gutter">
      <div class="layout-col" style="flex-basis: 33.3333%">
        <div class="layout-cell">span: 8</div>
      </div>
      <div class="layout-col" style="flex-basis: 33.3333%; margin-left: 33.3333%">
        <div class="layout-cell strong">offset: 8</div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.layout-row {
  display: flex;
  flex-wrap: wrap;
  margin-block: 12px;
}
.layout-col {
  box-sizing: border-box;
  min-width: 0;
}
.layout-cell {
  padding: 12px 0;
  text-align: center;
  background: var(--m-primary-color-light);
  color: var(--m-primary-color);
  font-size: 12px;
}
.layout-cell.strong {
  background: var(--m-primary-color);
  color: #fff;
}
.gutter {
  margin-inline: -4px;
}
.gutter .layout-col {
  padding-inline: 4px;
}
</style>
