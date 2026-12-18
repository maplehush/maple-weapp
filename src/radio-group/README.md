# RadioGroup 单选框组

通过子项的 name 统一管理互斥选项。

## 引入

```json
{
  "usingComponents": {
    "m-radio-group": "maple-weapp/radio-group/index",
    "m-radio": "maple-weapp/radio/index"
  }
}
```

## 使用

```xml
<m-radio-group value="{{mode}}" bind:change="onChange">
  <m-radio name="light" label="浅色" />
  <m-radio name="dark" label="深色" />
</m-radio-group>
```

## 属性（Props）

| 属性          | 类型             | 默认值  | 说明           |
| ------------- | ---------------- | ------- | -------------- |
| value         | `String \| null` | `null`  | 选中的子项名称 |
| default-value | `String`         | `''`    | 选中的子项名称 |
| disabled      | `Boolean`        | `false` | 是否禁用       |
| custom-style  | `String`         | `''`    | 根节点内联样式 |

## 事件（Events）

| 事件名      | 参数                | 说明           |
| ----------- | ------------------- | -------------- |
| bind:change | `{ value: string }` | 选择变化时触发 |

## 插槽与外部样式类

- 插槽：`默认插槽`

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |

## CSS Variables

无单独列出的组件变量。
