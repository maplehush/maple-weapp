# ActionSheet 动作面板

## 阶段 C 升级

新增 `overlay-blur`（Boolean，默认 false），向内部 Popup 透传；主体使用提亮浮层与微投影，按压采用一级透明填充，取消分隔带使用页面底色。新增 m-class-overlay / m-class-header / m-class-body / m-class-footer，分别用于遮罩、说明、选项列表、取消区。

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
| overlay-blur | `Boolean` | `false` | 是否开启毛玻璃背景模糊遮罩 |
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

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-overlay` | 遮罩区域 |
| `m-class-header` | 头部 / 标签 / 标题区域 |
| `m-class-body` | 正文区域 |
| `m-class-footer` | 底部操作区 |

## CSS Variables

| 变量名                | 默认值                        | 说明       |
| --------------------- | ----------------------------- | ---------- |
| `--m-action-sheet-bg` | `var(--m-bg-container)` | 面板背景色 |
