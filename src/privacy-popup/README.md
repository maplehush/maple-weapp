# PrivacyPopup 隐私授权

用于对接微信小程序 `wx.onNeedPrivacyAuthorization` 的合规隐私授权弹窗，内置 `open-type="agreePrivacyAuthorization"` 按钮。

## 引入

```json
{
  "usingComponents": {
    "m-privacy-popup": "maple-weapp/privacy-popup/index",
    "m-cell-group": "maple-weapp/cell-group/index",
    "m-cell": "maple-weapp/cell/index"
  }
}
```

## 代码演示

### 合规隐私弹窗

原生组件监听微信隐私授权事件并将用户选择交回微信处理；此处通过 `visible` 预览交互，H5 不执行真实微信授权。

```xml
<m-cell-group inset="{{true}}">
  <m-cell
    title="预览隐私授权弹窗"
    is-link="{{true}}"
    bind:click="onOpenPrivacy"
  />
</m-cell-group>

<m-privacy-popup
  visible="{{visible}}"
  title="用户隐私保护提示"
  bind:agree="onAgree"
  bind:disagree="onDisagree"
/>
```

```ts
Page({
  data: { visible: false },
  onOpenPrivacy() {
    this.setData({ visible: true });
  },
  onAgree() {
    this.setData({ visible: false });
  },
  onDisagree() {
    this.setData({ visible: false });
  },
});
```

## API

### Props

| 属性          | 类型            | 默认值                                           | 说明                                                |
| ------------- | --------------- | ------------------------------------------------ | --------------------------------------------------- |
| overlay-blur | `Boolean` | `false` | 是否开启毛玻璃背景模糊遮罩 |
| visible       | Boolean         | `false`                                          | 外部控制显示；隐私授权请求也会打开                  |
| title         | String          | `'用户隐私保护提示'`                             | 标题                                                |
| desc          | String          | `'在你使用当前功能前，请仔细阅读并同意'`         | 协议名前文案                                        |
| protocol-name | String          | `'《小程序隐私保护指引》'`                       | 协议展示名称                                        |
| sub-desc      | String          | `'如你同意该指引，请点击“同意并继续”开始使用。'` | 协议后说明                                          |
| confirm-text  | String          | `'同意并继续'`                                   | 确认文案                                            |
| cancel-text   | String          | `'暂不同意'`                                     | 拒绝文案                                            |
| theme         | String          | `''`                                             | 留空跟随宿主主题；支持 light / dark                 |
| theme-vars    | Object / String | `{}`                                             | Object 或 CSS 字符串；显式 theme 下覆盖 portal 主题 |
| custom-style  | String          | `""`                                             | 根节点内联样式                                      |

### Events

`agree` / `disagree` / `close` / `open-contract`，无额外数据。同意仅由原生授权事件确认。

### Slots

无。

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-overlay` | 遮罩区域 |
| `m-class-header` | 头部 / 标签 / 标题区域 |
| `m-class-body` | 正文区域 |
| `m-class-footer` | 底部操作区 |

### CSS Variables

继承通用语义颜色 token。


### 使用说明

基于 Popup 的原生隐私授权弹窗，文案通过属性传入；同意由原生授权回调确认。

### 组件行为说明

支持`overlay-blur`（Boolean，默认 false），向内部 Popup 透传；主体使用提亮浮层与微投影。支持m-class-overlay / m-class-header / m-class-body / m-class-footer，分别用于遮罩、标题、正文、按钮区。保留微信原生隐私授权、协议打开与回调清理逻辑。
