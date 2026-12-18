# Tabs 标签页

## 阶段 B · 新增指示条与柔和胶囊

新增 `variant="line | pill"`，默认 `pill` 保留既有形态。`pill-style="solid | soft"` 默认 `solid`，soft 使用主题浅底与主色文字；line 使用 6rpx 圆头指示条和主色微光。保留横向滚动、自动定位、禁用与受控值。

```xml
<m-tabs variant="line" options="{{options}}" value="{{value}}" />
<m-tabs variant="pill" pill-style="soft" options="{{options}}" />
```

新增 `m-class-active` 作用于激活项。

横向滚动胶囊分类条，默认首尾与页面列表严丝合缝对齐，滚动时平滑贴边滑出。

## 引入

```json
{
  "usingComponents": {
    "m-tabs": "maple-weapp/tabs/index"
  }
}
```

## 使用

```xml
<m-tabs options="{{tabs}}" value="{{active}}" bind:change="onTabChange" />
```

## 属性（Props）

| 属性          | 类型             | 默认值 | 说明                                   |
| ------------- | ---------------- | ------ | -------------------------------------- |
| variant | `String` | `'pill'` | line / pill；保留原有胶囊默认值 |
| pill-style | `String` | `'solid'` | solid / soft；用于 pill 形态 |
| options       | `TabOption[]`    | `[]`   | 选项数组 `{ value, label, disabled? }` |
| value         | `String \| null` | `null` | 受控选中值 / 默认值                    |
| default-value | `String`         | `''`   | 受控选中值 / 默认值                    |
| custom-style  | `String`         | `''`   | 根节点内联样式                         |

## 事件（Events）

| 事件名      | 参数               | 说明           |
| ----------- | ------------------ | -------------- |
| bind:change | `{ value, index }` | 切换选项时触发 |

## 插槽与外部样式类

- 无插槽。

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-active` | 激活项 / 可操作节点 |

## CSS Variables

| 变量名               | 默认值                   | 说明           |
| -------------------- | ------------------------ | -------------- |
| `--m-tabs-padding-x` | `28rpx`                  | 首尾对齐留白   |
| `--m-tabs-active-bg` | `var(--m-primary-color)` | 选中胶囊背景色 |
