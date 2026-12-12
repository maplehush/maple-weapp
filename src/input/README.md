# Input 输入框

单行表单输入框，支持受控/非受控、前缀图标、一键清除、密码显隐切换与错误提示。

## 引入

```json
{
  "usingComponents": {
    "m-input": "maple-weapp/input/index"
  }
}
```

## 使用

```xml
<m-input label="邮箱" value="{{email}}" clearable="{{true}}" bind:change="onEmailChange" />
<m-input label="密码" password="{{true}}" clearable="{{true}}" />
```

## 属性（Props）

| 属性          | 类型             | 默认值      | 说明                                                          |
| ------------- | ---------------- | ----------- | ------------------------------------------------------------- |
| value         | `String \| null` | `null`      | 受控值 / 非受控默认值                                         |
| default-value | `String`         | `''`        | 受控值 / 非受控默认值                                         |
| label         | `String`         | `''`        | 左侧标题                                                      |
| placeholder   | `String`         | `'请输入'`  | 占位提示文案                                                  |
| type          | `String`         | `'text'`    | 输入类型：`text` / `number` / `idcard` / `digit` / `nickname` |
| password      | `Boolean`        | `false`     | 是否为密码输入（自动附带显隐切换按钮）                        |
| clearable     | `Boolean`        | `false`     | 是否显示一键清除按钮                                          |
| disabled      | `Boolean`        | `false`     | 是否禁用                                                      |
| maxlength     | `Number`         | `140`       | —                                                             |
| prefix-icon   | `String`         | `''`        | 前置图标名                                                    |
| align         | `String`         | `'left'`    | —                                                             |
| status        | `String`         | `'default'` | 状态：`default` / `error`                                     |
| tips          | `String`         | `''`        | 底部辅助或错误提示文案                                        |
| bordered      | `Boolean`        | `true`      | 是否显示底部分割线                                            |
| custom-style  | `String`         | `''`        | 根节点内联样式                                                |

## 事件（Events）

| 事件名                      | 参数                | 说明                             |
| --------------------------- | ------------------- | -------------------------------- |
| bind:change                 | `{ value, cursor }` | 输入内容变化时触发               |
| bind:clear                  | `-`                 | 点击清除按钮时触发               |
| bind:focus / blur / confirm | `detail`            | 聚焦 / 失焦 / 点击键盘完成时触发 |

## 插槽与外部样式类

- 插槽：`suffix`
- 外部样式类：`m-class`、`m-class-input`、`m-class-label`

## CSS Variables

| 变量名                  | 默认值                        | 说明         |
| ----------------------- | ----------------------------- | ------------ |
| `--m-input-bg`          | `var(--m-bg-color-container)` | 背景色       |
| `--m-input-label-width` | `148rpx`                      | 左侧标签宽度 |
