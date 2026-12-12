# CellGroup 单元格组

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
| custom-style | `String` | `''`   | 根节点内联样式 |

## 事件（Events）

无自定义事件。

## 插槽与外部样式类

- 插槽：`默认插槽`
- 外部样式类：`m-class`

## CSS Variables

无单独列出的组件变量。
