# Layout 布局

基于 24 列栅格系统的响应式布局容器，由 `<m-row>` 与 `<m-col>` 配套使用。

## 引入

```json
{
  "usingComponents": {
    "m-row": "maple-weapp/row/index",
    "m-col": "maple-weapp/col/index"
  }
}
```

## 代码演示

### 基础栅格

通过 `span` 设置列宽占比（总宽 24 列）。

```xml
<m-row>
  <m-col span="{{24}}">span: 24</m-col>
</m-row>
<m-row>
  <m-col span="{{12}}">span: 12</m-col>
  <m-col span="{{12}}">span: 12</m-col>
</m-row>
<m-row>
  <m-col span="{{8}}">span: 8</m-col>
  <m-col span="{{8}}">span: 8</m-col>
  <m-col span="{{8}}">span: 8</m-col>
</m-row>
```

### 列间距与偏移

通过 `gutter` 设置列间距（单位 `rpx`），通过 `offset` 设置左侧偏移列数。

```xml
<m-row gutter="{{16}}">
  <m-col span="{{8}}">span: 8</m-col>
  <m-col span="{{8}}">span: 8</m-col>
  <m-col span="{{8}}">span: 8</m-col>
</m-row>
<m-row gutter="{{16}}">
  <m-col span="{{8}}">span: 8</m-col>
  <m-col
    span="{{8}}"
    offset="{{8}}"
  >
    offset: 8
  </m-col>
</m-row>
```

## API

### Row Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| gutter | Number | 0 | 非负列间距，单位 rpx，两侧各半；改变时同步子列 |
| justify | String | start | start / center / end / space-between / space-around |
| align | String | top | top / middle / bottom / stretch |
| wrap | Boolean | true | 是否换行 |
| custom-style | 任意类型 | 空字符串 | 根节点内联样式 |

### Col Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| span | 任意类型 | 0 | 1–24 的整数；0 为等分弹性列 |
| offset | 任意类型 | 0 | 0–23 的整数，向左保留格数 |
| custom-style | 任意类型 | 空字符串 | 根节点内联样式 |

span、offset 自动取整和限制范围，非有限数值回退 0；gutter 非法或负值按 0。Row 使用负外边距抵消列的半间距，嵌套时每组 Row/Col 自行分配间距。所有组件支持默认插槽和 m-class。offset 与 span 总和应不超过 24；超出时在 wrap 模式换行。

### 组件行为说明

24 栅格布局，由 m-row 和 m-col 组成。使用 relations 同步间距，无 DOM 测量。
