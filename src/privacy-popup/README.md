# PrivacyPopup 隐私授权

基于 Popup 的原生隐私授权弹窗，文案通过属性传入；同意由原生授权回调确认。

## 引入

```json
{ "usingComponents": { "m-privacy-popup": "maple-weapp/privacy-popup/index" } }
```

## 代码演示

```xml
<m-privacy-popup />
```

## API

### Props

| 属性          | 类型            | 默认值                                           | 说明                                                |
| ------------- | --------------- | ------------------------------------------------ | --------------------------------------------------- |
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

### CSS Variables

继承通用语义颜色 token。
