# Dialog 确认框

用于重要操作前的二次确认或信息告知，支持组件式与命令式调用，兼容警示危险操作态。

## 引入

```json
{
  "usingComponents": {
    "m-dialog": "maple-weapp/dialog/index",
    "m-cell-group": "maple-weapp/cell-group/index",
    "m-cell": "maple-weapp/cell/index"
  }
}
```

## 代码演示

### 基础与警示确认框

通过 `visible` 控制显隐，通过 `confirm-theme="danger"` 突出危险操作按钮。

```xml
<m-cell-group inset="{{true}}">
  <m-cell
    title="基础确认框"
    is-link="{{true}}"
    bind:click="onOpenBase"
  />
  <m-cell
    title="单按钮提示框"
    is-link="{{true}}"
    bind:click="onOpenAlert"
  />
  <m-cell
    title="危险警示确认框"
    is-link="{{true}}"
    bind:click="onOpenDanger"
  />
</m-cell-group>

<m-dialog
  visible="{{visible}}"
  title="{{dialogTitle}}"
  content="{{dialogContent}}"
  confirm-text="{{confirmText}}"
  show-cancel="{{showCancel}}"
  confirm-theme="{{confirmTheme}}"
  bind:confirm="onConfirm"
  bind:cancel="onCancel"
/>
```

```ts
Page({
  data: {
    visible: false,
    dialogTitle: '确认操作',
    dialogContent: '是否应用当前配置？',
    confirmText: '确认',
    confirmTheme: 'primary',
    showCancel: true,
  },
  onOpenBase() {
    this.setData({
      visible: true,
      dialogTitle: '确认操作',
      dialogContent: '是否应用当前配置？',
      confirmText: '确认',
      confirmTheme: 'primary',
      showCancel: true,
    });
  },
  onOpenAlert() {
    this.setData({
      visible: true,
      dialogTitle: '信息提示',
      dialogContent: '内容已更新完成。',
      confirmText: '确认',
      confirmTheme: 'primary',
      showCancel: false,
    });
  },
  onOpenDanger() {
    this.setData({
      visible: true,
      dialogTitle: '确认删除',
      dialogContent: '删除后该记录将无法恢复，请谨慎操作。',
      confirmText: '确认删除',
      confirmTheme: 'danger',
      showCancel: true,
    });
  },
  onConfirm() {
    this.setData({ visible: false });
    wx.showToast({ title: '已确认（演示）', icon: 'none' });
  },
  onCancel() {
    this.setData({ visible: false });
  },
});
```

## API

### 属性（Props）

| 属性                   | 类型               | 默认值         | 说明                            |
| ---------------------- | ------------------ | -------------- | ------------------------------- |
| overlay-blur | `Boolean` | `false` | 是否开启毛玻璃背景模糊遮罩 |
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

### 事件（Events）

| 事件名              | 参数                   | 说明               |
| ------------------- | ---------------------- | ------------------ |
| bind:confirm        | `{ trigger }`          | 确认时触发         |
| bind:cancel         | `{ trigger }`          | 取消时触发         |
| bind:visible-change | `{ visible, trigger }` | 请求更新显隐时触发 |

### 插槽与外部样式类

- 插槽：`top`、`content`、`默认插槽`

外部样式类见 External Classes 表。

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-header` | 头部 / 标签 / 标题区域 |
| `m-class-content` | 主体内容 |
| `m-class-footer` | 底部操作区 |
| `m-class-overlay` | 遮罩区域 |
| `m-class-body` | 正文区域 |

### CSS Variables

| 变量名                     | 默认值                   | 说明           |
| -------------------------- | ------------------------ | -------------- |
| `--m-dialog-confirm-color` | `var(--m-primary-color)` | 主确认按钮色   |
| `--m-dialog-danger-color`  | `var(--m-danger-color)`   | 危险确认按钮色 |


### 使用说明

支持`overlay-blur`（Boolean，默认 `false`），函数调用同样支持 `Dialog.confirm({ overlayBlur: false })`。遮罩采用全局模糊变量，卡片采用提亮浮层与微投影；保留现有 Portal、Promise 与事件逻辑。


外部样式类见 External Classes 表。

iOS 极简风格模态确认框，支持 `Dialog.confirm()` / `Dialog.alert()` 命令式调用（自动定位当前页面实例）。

### 组件行为说明

遮罩使用 fade（240ms），内容使用 dialog-bounce（300ms），沿用 Transition 双帧状态机。关闭请求保留既有事件和 Promise 结果时机，Portal 在完整退场后卸载，随后派发 after-leave。
