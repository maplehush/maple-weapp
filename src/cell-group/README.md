# CellGroup 单元格组

## Batch 1 间距修复

inset 默认外边距为 0，与外层布局和标题对齐。使用 --m-cell-group-inset-margin 自定义留白，避免叠加默认缩进。

## 阶段 C 升级

新增 `inset`（Boolean，默认 false），开启后使用卡片细描边、微投影和通过变量控制留白；保留旧组件级背景、边框和圆角变量。

为一组 Cell 提供统一的表面和圆角。

## 引入

```json
{
  "usingComponents": {
    "m-cell-group": "maple-weapp/cell-group/index",
    "m-cell": "maple-weapp/cell/index"
  }
}
```

## 使用

```xml
<m-cell-group>
  <m-cell title="偏好设置" is-link="{{true}}" />
</m-cell-group>
```

## 属性（Props）

| 属性         | 类型     | 默认值 | 说明           |
| ------------ | -------- | ------ | -------------- |
| inset | `Boolean` | `false` | 是否使用带细描边和微投影的卡片分组 |
| custom-style | `String` | `''`   | 根节点内联样式 |

## 事件（Events）

无自定义事件。

## 插槽与外部样式类

- 插槽：`默认插槽`

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |

## CSS Variables

无单独列出的组件变量。
