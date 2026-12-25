# Switch 开关

用于在开启与关闭两种互斥状态之间即时切换，支持加载态与自定义尺寸。

## 引入

```json
{
  "usingComponents": {
    "m-switch": "maple-weapp/switch/index"
  }
}
```

## 代码演示

### 基础开关

通过 `value` 控制开关状态，点击触发 `bind:change`。

```xml
<m-switch
  value="{{checked}}"
  bind:change="onChange"
/>
```

### 禁用与加载状态

设置 `disabled` 禁用点击，设置 `loading` 展示异步切换加载指示器。

```xml
<m-switch
  value="{{true}}"
  disabled="{{true}}"
/>
<m-switch
  value="{{true}}"
  loading="{{true}}"
/>
```

```ts
Page({ data:{checked:true}, onChange(e:WechatMiniprogram.CustomEvent<{value:boolean}>) {this.setData({checked:e.detail.value});} });
```

## API

### 属性（Props）

| 属性          | 类型              | 默认值     | 说明                               |
| ------------- | ----------------- | ---------- | ---------------------------------- |
| value         | `Boolean \| null` | `null`     | 受控开关状态 / 默认值              |
| default-value | `Boolean`         | `false`    | 受控开关状态 / 默认值              |
| disabled      | `Boolean`         | `false`    | 是否禁用                           |
| loading       | `Boolean`         | `false`    | 是否处于异步加载态                 |
| size          | `String`          | `'medium'` | 尺寸：`small` / `medium` / `large` |
| custom-style  | `String`          | `''`       | 根节点内联样式                     |

### 事件（Events）

| 事件名      | 参数                 | 说明               |
| ----------- | -------------------- | ------------------ |
| bind:change | `{ value: boolean }` | 开关状态切换时触发 |

### 插槽与外部样式类

- 无插槽。

外部样式类见 External Classes 表。

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-active` | 选中开关根节点 |

### CSS Variables

无单独列出的组件变量。


### 使用说明

用于二元状态切换，接入 controlledBehavior 支持受控与非受控双模式、三档尺寸与加载态。

### 组件行为说明

关闭态使用 `--m-fill-color-4`，滑块使用微阴影与按压拉伸，选中时按压保持右侧对齐。disabled 和 loading 时不拉伸。支持`m-class-active` 作用于已选中开关根节点。
