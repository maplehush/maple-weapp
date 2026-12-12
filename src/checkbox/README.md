# Checkbox 复选框

支持独立勾选（协议确认场景）或配合 `<m-checkbox-group>` 进行多选。

## 引入

```json
{
  "usingComponents": {
    "m-checkbox": "maple-weapp/checkbox/index",
    "m-checkbox-group": "maple-weapp/checkbox-group/index"
  }
}
```

## 使用

```xml
<m-checkbox value="{{agree}}" shape="round" bind:change="onAgree">同意用户协议</m-checkbox>
<m-checkbox-group value="{{list}}" bind:change="onGroupChange">
  <m-checkbox name="a" label="选项 A" />
  <m-checkbox name="b" label="选项 B" />
</m-checkbox-group>
```

## 属性（Props）

| 属性          | 类型              | 默认值     | 说明                                 |
| ------------- | ----------------- | ---------- | ------------------------------------ |
| value         | `Boolean \| null` | `null`     | 独立使用时的受控/默认勾选状态        |
| default-value | `Boolean`         | `false`    | 独立使用时的受控/默认勾选状态        |
| name          | `String`          | `''`       | 在 `<m-checkbox-group>` 中的唯一标识 |
| label         | `String`          | `''`       | 选项文案                             |
| shape         | `String`          | `'square'` | 选框形状：`square` / `round`         |
| disabled      | `Boolean`         | `false`    | 是否禁用                             |
| custom-style  | `String`          | `''`       | 根节点内联样式                       |

## 事件（Events）

| 事件名      | 参数        | 说明               |
| ----------- | ----------- | ------------------ |
| bind:change | `{ value }` | 勾选状态变化时触发 |

## 插槽与外部样式类

- 插槽：`默认插槽`
- 外部样式类：`m-class`

## CSS Variables

| 变量名                       | 默认值                   | 说明   |
| ---------------------------- | ------------------------ | ------ |
| `--m-checkbox-checked-color` | `var(--m-primary-color)` | 选中色 |
