# SideBar 侧边栏

垂直导航菜单，常用于商品分类或内容频道的左右分栏切换。

## 引入

```json
{
  "usingComponents": {
    "m-side-bar": "maple-weapp/side-bar/index",
    "m-side-bar-item": "maple-weapp/side-bar-item/index"
  }
}
```

## 代码演示

### 基础用法

搭配 `<m-side-bar-item>` 使用，支持徽标与禁用态。

```xml
<m-side-bar
  value="{{active}}"
  bind:change="onChange"
>
  <m-side-bar-item
    value="0"
    label="推荐"
  />
  <m-side-bar-item
    value="1"
    label="数码"
    badge="5"
  />
  <m-side-bar-item
    value="2"
    label="家居"
  />
  <m-side-bar-item
    value="3"
    label="已售罄"
    disabled="{{true}}"
  />
</m-side-bar>
```

```ts
Page({
  data: { active:'0' },
  onChange(e: WechatMiniprogram.CustomEvent<{value:string}>) { this.setData({active:e.detail.value}); },
});
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| value | 任意类型 | `0` | 未指定或 null 时使用从 0 开始的顺序索引；可用字符串/数字 |
| width | String | `"196rpx"` | 侧栏宽度；容器需要明确高度 |


### 使用说明


change detail 为 `{ value, label }`，宿主需回传 value。重复选中不派发。

| SideBarItem 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| label / icon | 任意类型 | 空字符串 | 标题 / 前置图标 |
| badge | String | 空字符串 | 数字或文本徽标 |
| dot | Boolean | false | 红点，优先于 badge |
| disabled | Boolean | false | 禁用选择 |
默认插槽用于放入子项。两组件支持 custom-style 与 m-class。左右联动由宿主管理：change 回调更新受控值和右侧 scroll-view 的 scroll-into-view；右侧 bindscroll 按分组位置更新 value，不再写入 scroll-into-view，以避免循环滚动。展台包含完整示例。未匹配值时不选中任何项，也不标记邻接项。


激活项变化后，父组件通过子组件自身的测量将激活项滚入中间可视区，避免跨组件 ID 选择器失效。展台按实际分组高度联动，左侧点击锁 360ms，右侧滚后 120ms 同步，触底激活最后项；新触摸会主动解除点击锁，禁用项独立演示。

### 组件行为说明

左侧主色指示条、邻接圆角、图标、红点/数字徽标及禁用项。
