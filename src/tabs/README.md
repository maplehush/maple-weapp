# Tabs 标签页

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
- 外部样式类：`m-class`

## CSS Variables

| 变量名               | 默认值                   | 说明           |
| -------------------- | ------------------------ | -------------- |
| `--m-tabs-padding-x` | `28rpx`                  | 首尾对齐留白   |
| `--m-tabs-active-bg` | `var(--m-primary-color)` | 选中胶囊背景色 |
