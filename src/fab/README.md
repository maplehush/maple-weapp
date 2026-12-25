# Fab 悬浮按钮

悬浮在页面角落的高频操作按钮，支持纯图标与带文案胶囊两种形态。

## 引入

```json
{
  "usingComponents": {
    "m-fab": "maple-weapp/fab/index"
  }
}
```

## 代码演示

### 图标与文案形态

通过 `icon` 设置图标，传入 `text` 自动切换为胶囊形态。

```xml
<view style="display: flex; align-items: center; gap: 56rpx">
  <m-fab
    draggable="{{false}}"
    custom-style="position:relative;transform:none;left:auto;top:auto;right:auto;bottom:auto"
    icon="plus"
    bind:click="onAdd"
  />
  <m-fab
    draggable="{{false}}"
    custom-style="position:relative;transform:none;left:auto;top:auto;right:auto;bottom:auto"
    icon="sparkles"
    text="新建"
    bind:click="onCreate"
  />
</view>
```

平铺形态演示通过 `custom-style` 改为相对定位；页面悬浮使用时移除该覆盖，恢复组件默认定位。

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| icon | String | `"plus"` | 取值与行为见使用说明 |
| text | String | `""` | 取值与行为见使用说明 |
| theme | String | `"primary"` | primary / default / dark |
| draggable | Boolean | `true` | 取值与行为见使用说明 |
| magnetic | Boolean | `true` | 取值与行为见使用说明 |
| gap | Number | `16` | 取值与行为见使用说明 |
| bottom | Number | `96` | 取值与行为见使用说明 |
| actions | Array | `[]` | MFabAction[]，icon、text、value、disabled |
| z-index | Number | `900` | 取值与行为见使用说明 |


### 使用说明

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| icon / text | String | plus / 空 | 主图标和文案，文案非空为胶囊 |
| draggable / magnetic | Boolean | true / true | 拖拽、松手贴边 |
| gap / bottom | Number | 16 / 96 | 左右间距、初始距底部距离，单位 px，允许 0 |
| zIndex | Number | 900 | 层级 |
事件：click（无菜单时）、expand-change（expanded）、select（action、index）、drag-end（x、y、side）。坐标为按钮左上角 CSS px。
默认插槽可自定义按钮内容，外部类 m-class / m-class-btn，支持 customStyle。
尺寸在 ready 后测量，窗口变化时重新约束位置；禁用拖动仍可点击。多指或 touchcancel 恢复拖动起点，不提交坐标；拖动后抑制关联 tap，禁用菜单项不触发 select。
拖动过程中仅 WXS setStyle，松手才通知逻辑层；不保证所有机型固定 60fps，需真机性能验收。
使用 fixed 定位，请挂在页面顶层，避免置于带 transform 的祖先中。菜单向上展开；菜单较多时应为顶部保留空间。本组件不自动避让宿主自定义 tabbar，请配置 bottom。

### 组件行为说明

WXS 视图层拖拽与左右贴边吸附，支持圆形图标、胶囊按钮和子操作菜单。
