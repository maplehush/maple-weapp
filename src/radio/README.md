# Radio 单选框

配合 `<m-radio-group>` 使用的互斥单选控件，支持受控/非受控与禁用态。

## 引入

```json
{
  "usingComponents": {
    "m-radio": "maple-weapp/radio/index",
    "m-radio-group": "maple-weapp/radio-group/index"
  }
}
```

## 使用

```xml
<m-radio-group value="{{mode}}" bind:change="onModeChange">
  <m-radio name="light" label="浅色模式" />
  <m-radio name="dark" label="暗夜模式" />
</m-radio-group>
```

## 属性（Props）

| 属性         | 类型      | 默认值  | 说明                              |
| ------------ | --------- | ------- | --------------------------------- |
| name         | `String`  | `''`    | 在 `<m-radio-group>` 中的唯一标识 |
| label        | `String`  | `''`    | 选项文案                          |
| disabled     | `Boolean` | `false` | 是否禁用                          |
| custom-style | `String`  | `''`    | 根节点内联样式                    |

## 事件（Events）

| 事件名               | 参数                | 说明                                  |
| -------------------- | ------------------- | ------------------------------------- |
| bind:change（Group） | `{ value: string }` | 选中项变化时由 `<m-radio-group>` 触发 |

## 插槽与外部样式类

- 插槽：`默认插槽`
- 外部样式类：`m-class`

## CSS Variables

| 变量名                    | 默认值                   | 说明   |
| ------------------------- | ------------------------ | ------ |
| `--m-radio-checked-color` | `var(--m-primary-color)` | 选中色 |
