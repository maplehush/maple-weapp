# ActionSheet 动作面板

基于 `<m-popup>` 封装的底部操作菜单，支持顶部说明、副标题、禁用态与危险红项。

## 引入

```json
{
  "usingComponents": {
    "m-action-sheet": "maple-weapp/action-sheet/index"
  }
}
```

## 使用

```xml
<m-action-sheet visible="{{show}}" items="{{items}}" bind:select="onSelect" bind:close="onClose" />
```

## 属性（Props）

| 属性                   | 类型                | 默认值    | 说明                                                       |
| ---------------------- | ------------------- | --------- | ---------------------------------------------------------- |
| visible                | `Boolean`           | `false`   | 是否展示                                                   |
| description            | `String`            | `''`      | 顶部说明文案                                               |
| items                  | `ActionSheetItem[]` | `[]`      | 选项数组 `{ label, subname?, value?, danger?, disabled? }` |
| cancel-text            | `String`            | `'取消'`  | 底部取消按钮文案                                           |
| show-cancel            | `Boolean`           | `true`    | 是否展示取消按钮                                           |
| close-on-overlay-click | `Boolean`           | `true`    | 是否允许点击遮罩关闭                                       |
| theme                  | `String`            | `'light'` | 透传主题                                                   |
| theme-vars             | `Object \| String`  | `{}`      | 自定义 CSS 变量对象或声明串                                |
| custom-style           | `String`            | `''`      | 根节点内联样式                                             |

## 事件（Events）

| 事件名              | 参数                     | 说明             |
| ------------------- | ------------------------ | ---------------- |
| bind:select         | `{ item, index, value }` | 选中某项时触发   |
| bind:cancel / close | `-`                      | 取消或关闭时触发 |

## 插槽与外部样式类

- 无插槽。
- 外部样式类：`m-class`

## CSS Variables

| 变量名                | 默认值                        | 说明       |
| --------------------- | ----------------------------- | ---------- |
| `--m-action-sheet-bg` | `var(--m-bg-color-container)` | 面板背景色 |
