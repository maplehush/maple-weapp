# Tabbar 底部导航栏

配合 `<m-tabbar-item>` 使用的毛玻璃底部标签栏，自动适配 iPhone 底部安全区。

## 引入

```json
{
  "usingComponents": {
    "m-tabbar": "maple-weapp/tabbar/index",
    "m-tabbar-item": "maple-weapp/tabbar-item/index"
  }
}
```

## 使用

```xml
<m-tabbar value="{{active}}" bind:change="onChange">
  <m-tabbar-item value="home" icon="layout-grid" label="组件" />
  <m-tabbar-item value="mine" icon="sliders-horizontal" label="我的" />
</m-tabbar>
```

## 属性（Props）

| 属性                   | 类型             | 默认值 | 说明               |
| ---------------------- | ---------------- | ------ | ------------------ |
| value                  | `String \| null` | `null` | 当前选中项标识     |
| default-value          | `String`         | `''`   | 当前选中项标识     |
| fixed                  | `Boolean`        | `true` | 是否固定在底部     |
| bordered               | `Boolean`        | `true` | 是否显示顶部分割线 |
| glass                  | `Boolean`        | `true` | 是否开启毛玻璃背景 |
| safe-area-inset-bottom | `Boolean`        | `true` | 是否适配底部安全区 |
| custom-style           | `String`         | `''`   | 根节点内联样式     |

## 事件（Events）

| 事件名      | 参数                | 说明             |
| ----------- | ------------------- | ---------------- |
| bind:change | `{ value: string }` | 切换底栏项时触发 |

## 插槽与外部样式类

- 插槽：`默认插槽`
- 外部样式类：`m-class`

## CSS Variables

无单独列出的组件变量。
