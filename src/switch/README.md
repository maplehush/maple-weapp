# Switch 开关

## 阶段 B · 透明轨道与按压反馈

关闭态使用 `--m-fill-color-4`，滑块使用微阴影与按压拉伸，选中时按压保持右侧对齐。disabled 和 loading 时不拉伸。新增 `m-class-active` 作用于已选中开关根节点。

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

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-active` | 选中开关根节点 |

## CSS Variables

无单独列出的组件变量。
