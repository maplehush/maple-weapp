# Tabbar 底部导航栏

## 阶段 B · 统一毛玻璃与选中态

底栏使用全局毛玻璃和边框变量。新增 `m-class-active`，用于已有选中值时的底栏容器。由于 TabbarItem 为独立 isolated 组件，单项选中样式请将 `m-class-active` 传给 `<m-tabbar-item>`；该类仅在选中项上生效，不修改隔离模式。图标和文字颜色平滑过渡。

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

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-active` | 激活项 / 可操作节点 |

## CSS Variables

无单独列出的组件变量。
