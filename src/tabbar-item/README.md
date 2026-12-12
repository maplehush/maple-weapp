# TabbarItem 底栏项

配合 Tabbar 使用，父组件以 value 区分各个选项并派发 change。

## 引入

```json
{
  "usingComponents": {
    "m-tabbar-item": "maple-weapp/tabbar-item/index",
    "m-tabbar": "maple-weapp/tabbar/index"
  }
}
```

## 使用

```xml
<m-tabbar default-value="home">
  <m-tabbar-item value="home" icon="layout-grid" label="首页" />
</m-tabbar>
```

## 属性（Props）

| 属性         | 类型      | 默认值  | 说明           |
| ------------ | --------- | ------- | -------------- |
| value        | `String`  | `''`    | —              |
| icon         | `String`  | `''`    | 图标名称       |
| label        | `String`  | `''`    | 显示文字       |
| disabled     | `Boolean` | `false` | 是否禁用       |
| custom-style | `String`  | `''`    | 根节点内联样式 |

## 事件（Events）

无自定义事件。

## 插槽与外部样式类

- 插槽：`默认插槽`
- 外部样式类：`m-class`

## CSS Variables

无单独列出的组件变量。
