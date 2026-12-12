# Switch 开关

用于二元状态切换，接入 controlledBehavior 支持受控与非受控双模式、三档尺寸与加载态。

## 引入

```json
{
  "usingComponents": {
    "m-switch": "maple-weapp/switch/index"
  }
}
```

## 使用

```xml
<m-switch value="{{checked}}" bind:change="onSwitchChange" />
```

## 属性（Props）

| 属性          | 类型              | 默认值     | 说明                               |
| ------------- | ----------------- | ---------- | ---------------------------------- |
| value         | `Boolean \| null` | `null`     | 受控开关状态 / 默认值              |
| default-value | `Boolean`         | `false`    | 受控开关状态 / 默认值              |
| disabled      | `Boolean`         | `false`    | 是否禁用                           |
| loading       | `Boolean`         | `false`    | 是否处于异步加载态                 |
| size          | `String`          | `'medium'` | 尺寸：`small` / `medium` / `large` |
| custom-style  | `String`          | `''`       | 根节点内联样式                     |

## 事件（Events）

| 事件名      | 参数                 | 说明               |
| ----------- | -------------------- | ------------------ |
| bind:change | `{ value: boolean }` | 开关状态切换时触发 |

## 插槽与外部样式类

- 无插槽。
- 外部样式类：`m-class`、`m-class-dot`

## CSS Variables

无单独列出的组件变量。
