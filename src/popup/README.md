# Popup 弹出层

基于 `<root-portal>` 的通用遮罩弹出层，天然穿透自定义底栏，支持多实例共存与主题透传。

## 引入

```json
{
  "usingComponents": {
    "m-popup": "maple-weapp/popup/index"
  }
}
```

## 使用

```xml
<m-popup visible="{{show}}" placement="bottom" theme="{{theme}}" theme-vars="{{themeVars}}" bind:close="onClose">
  <view style="padding: 32rpx;">弹层内容</view>
</m-popup>
```

## 属性（Props）

| 属性                   | 类型               | 默认值     | 说明                                  |
| ---------------------- | ------------------ | ---------- | ------------------------------------- |
| overlay                | `Boolean`          | `true`     | 是否显示遮罩                          |
| round                  | `Boolean`          | `true`     | 是否使用圆角                          |
| safe-area-inset-bottom | `Boolean`          | `true`     | 是否保留底部安全区                    |
| show-handle            | `Boolean`          | `false`    | 是否显示拖拽指示条                    |
| visible                | `Boolean`          | `false`    | 是否展示                              |
| placement              | `String`           | `'bottom'` | 弹出位置：`bottom` / `center` / `top` |
| close-on-overlay-click | `Boolean`          | `true`     | 点击遮罩是否触发关闭                  |
| z-index                | `Number`           | `1000`     | 层级                                  |
| theme                  | `String`           | `'light'`  | 透传主题模式与变量串                  |
| theme-vars             | `Object \| String` | `{}`       | 自定义 CSS 变量对象或声明串           |
| custom-style           | `String`           | `''`       | 根节点内联样式                        |

## 事件（Events）

| 事件名              | 参数                   | 说明               |
| ------------------- | ---------------------- | ------------------ |
| bind:close          | `{ trigger }`          | 点击遮罩请求关闭   |
| bind:visible-change | `{ visible, trigger }` | 请求更新显隐时触发 |

## 插槽与外部样式类

- 插槽：`默认插槽`
- 外部样式类：`m-class`、`m-class-content`

## CSS Variables

| 变量名         | 默认值                        | 说明           |
| -------------- | ----------------------------- | -------------- |
| `--m-popup-bg` | `var(--m-bg-color-container)` | 弹层面板背景色 |
