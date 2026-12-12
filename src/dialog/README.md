# Dialog 确认框

iOS 极简风格模态确认框，支持 `Dialog.confirm()` / `Dialog.alert()` 命令式调用（自动定位当前页面实例）。

## 引入

```json
{
  "usingComponents": {
    "m-dialog": "maple-weapp/dialog/index"
  }
}
```

## 使用

```xml
<m-dialog id="m-dialog" theme="{{theme}}" theme-vars="{{themeVars}}" />
```

```ts
const ok = await Dialog.confirm({ title: '确认删除', content: '删除后不可恢复', confirmTheme: 'danger' });
```

## 属性（Props）

| 属性                   | 类型               | 默认值         | 说明                            |
| ---------------------- | ------------------ | -------------- | ------------------------------- |
| z-index                | `Number`           | `1100`         | 层级                            |
| theme                  | `String`           | `'light'`      | 透传主题模式与变量串            |
| theme-vars             | `Object \| String` | `{}`           | 自定义 CSS 变量对象或声明串     |
| visible                | `Boolean`          | `false`        | 是否显示                        |
| title                  | `String`           | `''`           | 标题                            |
| content                | `String`           | `''`           | 正文内容                        |
| confirm-text           | `String`           | `'确认'`       | 确认按钮文字                    |
| cancel-text            | `String`           | `'取消'`       | 取消按钮文字                    |
| show-cancel            | `Boolean`          | `true`         | 是否显示取消按钮                |
| confirm-theme          | `String`           | `'primary'`    | 确认按钮主题：primary / danger  |
| button-layout          | `String`           | `'horizontal'` | 按钮布局：horizontal / vertical |
| close-on-overlay-click | `Boolean`          | `false`        | 是否允许点击遮罩关闭            |
| custom-style           | `String`           | `''`           | 根节点内联样式                  |

## 事件（Events）

| 事件名              | 参数                   | 说明               |
| ------------------- | ---------------------- | ------------------ |
| bind:confirm        | `{ trigger }`          | 确认时触发         |
| bind:cancel         | `{ trigger }`          | 取消时触发         |
| bind:visible-change | `{ visible, trigger }` | 请求更新显隐时触发 |

## 插槽与外部样式类

- 插槽：`top`、`content`、`默认插槽`
- 外部样式类：`m-class`、`m-class-title`、`m-class-content`、`m-class-confirm`、`m-class-cancel`

## CSS Variables

| 变量名                     | 默认值                   | 说明           |
| -------------------------- | ------------------------ | -------------- |
| `--m-dialog-confirm-color` | `var(--m-primary-color)` | 主确认按钮色   |
| `--m-dialog-danger-color`  | `var(--m-error-color)`   | 危险确认按钮色 |
