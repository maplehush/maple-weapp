# DropdownMenu 下拉菜单

向下弹出的筛选菜单列表，常用于商品列表的多条件筛选与排序。

## 引入

```json
{
  "usingComponents": {
    "m-dropdown-menu": "maple-weapp/dropdown-menu/index",
    "m-dropdown-item": "maple-weapp/dropdown-item/index"
  }
}
```

## 代码演示

### 基础筛选

通过 `options` 配置下拉项，选中后自动收起并更新标题。

```xml
<m-dropdown-menu>
  <m-dropdown-item
    value="{{category}}"
    options="{{categoryOptions}}"
    bind:change="onCategoryChange"
  />
  <m-dropdown-item
    value="{{sort}}"
    options="{{sortOptions}}"
    bind:change="onSortChange"
  />
</m-dropdown-menu>
```

```ts
Page({
  data: { category:'all', sort:0, categoryOptions:[{label:'全部商品',value:'all'},{label:'数码',value:'digital'},{label:'服饰',value:'clothes'},{label:'暂未开放',value:'disabled',disabled:true}], sortOptions:[{label:'默认排序',value:0},{label:'价格升序',value:1},{label:'销量优先',value:2}] },
  onCategoryChange(e: WechatMiniprogram.CustomEvent<{value:string}>) { this.setData({category:e.detail.value}); },
  onSortChange(e: WechatMiniprogram.CustomEvent<{value:number}>) { this.setData({sort:e.detail.value}); },
});
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| z-index | Number | `1100` | 浮层层级 |
| close-on-click-overlay | Boolean | `true` | 点击遮罩关闭 |
| duration | Number | `220` | 展开和收起时长，毫秒，支持 0 |


### 使用说明


| 子项属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| title | 任意类型 | 空 | 固定标题；未指定时显示当前选中项 label |
| value | 任意类型 | 空 | 受控的 string 或 number，保留值类型 |
| options | 任意类型 | [] | `{ label, value, disabled? }[]` |
| disabled | 任意类型 | false | 禁用菜单项 |
子项 change detail 为 `{ value, option }`，宿主更新 value。列表禁用项不触发事件；选择后自动关闭。默认插槽可放自定义筛选，重置/确认由业务处理；调用菜单实例 close() 收起。切后台、窗口尺寸变化时关闭。快速切换或关闭会取消尚未完成的测量与动画回调。m-class 与 custom-style 分别定制菜单和子项根节点。

浮层采用 fixed 定位。避免在带 transform、filter、overflow 裁切的祖先中使用，以免改变固定定位包含块或裁切浮层；页面布局变化后关闭并重新展开以重新测量。

### 组件行为说明

测量菜单栏底边，在其下方展开列表或自定义筛选面板。同一菜单同时只展开一项。
