# Tabs 标签页

用于在同一页面内进行内容分组切换，支持平滑滑块指示条、横向滚动与禁用项。

## 引入

```json
{
  "usingComponents": {
    "m-tabs": "maple-weapp/tabs/index"
  }
}
```

## 代码演示

### 基础用法

传入 `options` 数组并通过 `value` 控制当前激活项。

```xml
<m-tabs
  variant="line"
  value="{{active}}"
  options="{{tabs}}"
  bind:change="onChange"
/>
```

### 横向滚动与禁用项

当标签数量较多时自动支持横向滑动居中，单项配置 `disabled: true` 即可禁用。

```xml
<m-tabs
  variant="line"
  value="{{scrollActive}}"
  options="{{scrollTabs}}"
  bind:change="onScrollChange"
/>
```

```ts
Page({
  data: { active: 'recommend', scrollActive: 'all', tabs: [{label:'推荐',value:'recommend'},{label:'关注',value:'follow'},{label:'热门',value:'hot'}], scrollTabs: [{label:'全部',value:'all'},{label:'数码',value:'digital'},{label:'暂未开放',value:'off',disabled:true},{label:'家居',value:'home'},{label:'运动',value:'sport'},{label:'旅行',value:'travel'}] },
  onChange(e: WechatMiniprogram.CustomEvent<{value:string}>) { this.setData({active:e.detail.value}); },
  onScrollChange(e: WechatMiniprogram.CustomEvent<{value:string}>) { this.setData({scrollActive:e.detail.value}); },
});
```

## API

### 属性（Props）

| 属性          | 类型             | 默认值 | 说明                                   |
| ------------- | ---------------- | ------ | -------------------------------------- |
| variant | `String` | `'pill'` | line / pill；保留原有胶囊默认值 |
| pill-style | `String` | `'solid'` | solid / soft；用于 pill 形态 |
| options       | `TabOption[]`    | `[]`   | 选项数组 `{ value, label, disabled? }` |
| value         | `String \| null` | `null` | 受控选中值 / 默认值                    |
| default-value | `String`         | `''`   | 受控选中值 / 默认值                    |
| custom-style  | `String`         | `''`   | 根节点内联样式                         |

### 事件（Events）

| 事件名      | 参数               | 说明           |
| ----------- | ------------------ | -------------- |
| bind:change | `{ value, index }` | 切换选项时触发 |

### 插槽与外部样式类

- 无插槽。

外部样式类见 External Classes 表。

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-active` | 激活项 / 可操作节点 |

### CSS Variables

| 变量名               | 默认值                   | 说明           |
| -------------------- | ------------------------ | -------------- |
| `--m-tabs-padding-x` | `28rpx`                  | 首尾对齐留白   |
| `--m-tabs-active-bg` | `var(--m-primary-color)` | 选中胶囊背景色 |


### 使用说明

支持`m-class-active` 作用于激活项。

横向滚动胶囊分类条，默认首尾与页面列表严丝合缝对齐，滚动时平滑贴边滑出。

### 组件行为说明

支持`variant="line | pill"`，默认 `pill` 保留既有形态。`pill-style="solid | soft"` 默认 `solid`，soft 使用主题浅底与主色文字；line 使用 6rpx 圆头指示条和主色微光。保留横向滚动、自动定位、禁用与受控值。
