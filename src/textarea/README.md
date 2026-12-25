# Textarea 多行文本

用于意见反馈、备注说明等长文本输入场景，支持字数统计、自适应高度与禁用态。

## 引入

```json
{
  "usingComponents": {
    "m-textarea": "maple-weapp/textarea/index"
  }
}
```

## 代码演示

### 基础与字数统计

通过 `maxlength` 与 `show-count` 在右下角实时展示字数进度。

```xml
<m-textarea
  value="{{remark}}"
  placeholder="请输入反馈意见..."
  maxlength="{{200}}"
  show-count="{{true}}"
  bind:change="onChange"
/>
```

### 自动增高与禁用

设置 `auto-height` 随输入内容自动撑开高度；设置 `disabled` 禁止编辑。

```xml
<m-textarea
  value="{{content}}"
  placeholder="输入多行自动增高"
  auto-height="{{true}}"
  bind:change="onContentChange"
/>
<m-textarea
  value="当前内容不可编辑"
  disabled="{{true}}"
/>
```

```ts
Page({
  data: { remark:'',content:'' },
  onChange(e:WechatMiniprogram.CustomEvent<{value:string}>) { this.setData({remark:e.detail.value}); },
  onContentChange(e:WechatMiniprogram.CustomEvent<{value:string}>) { this.setData({content:e.detail.value}); },
});
```

## API

### 属性（Props）

| 属性          | 类型              | 默认值         | 说明                                            |
| ------------- | ----------------- | -------------- | ----------------------------------------------- |
| variant       | `String`          | `'outlined'`   | outlined / filled / borderless / underlined     |
| status        | `String`          | `''`           | 空字符串 / error / warning                      |
| bordered      | `Boolean \| null` | `null`         | 旧属性：显式 false 为无边框；未传时使用 variant |
| value         | `String \| null`  | `null`         | 受控值 / 非受控默认值                           |
| default-value | `String`          | `''`           | 受控值 / 非受控默认值                           |
| label         | `String`          | `''`           | 顶部标题                                        |
| placeholder   | `String`          | `'请输入内容'` | 占位提示文案                                    |
| maxlength     | `Number`          | `200`          | 最大输入长度                                    |
| show-count    | `Boolean`         | `true`         | 是否展示右下角字数统计                          |
| auto-height   | `Boolean`         | `true`         | 是否随内容自动撑高                              |
| disabled      | `Boolean`         | `false`        | 是否禁用                                        |
| custom-style  | `String`          | `''`           | 根节点内联样式                                  |

### 事件（Events）

| 事件名            | 参数                | 说明              |
| ----------------- | ------------------- | ----------------- |
| bind:change       | `{ value, cursor }` | 内容变化时触发    |
| bind:focus / blur | `detail`            | 聚焦 / 失焦时触发 |

### 插槽与外部样式类

- 无插槽。

外部样式类见 External Classes 表。

### External Classes

| 类名              | 说明                   |
| :---------------- | :--------------------- |
| `m-class`         | 根节点                 |
| `m-class-content` | 主体内容               |
| `m-class-icon`    | 预留类；当前无内置图标 |

### CSS Variables

| 变量名                    | 默认值   | 说明         |
| ------------------------- | -------- | ------------ |
| `--m-textarea-min-height` | `160rpx` | 最小输入高度 |

### 光标颜色

组件默认按主题解析光标色：浅色 `#1D2129`、深色 `#F2F3F5`，并向原生组件传入 `cursor-color`。实际显示受渲染引擎和微信客户端限制。

`error-message` 显示在边框外部下方，并随 `status` 使用错误或警示颜色。

### 行数、光标与底角提示

| 属性         | 类型    | 默认值   | 说明                                           |
| ------------ | ------- | -------- | ---------------------------------------------- |
| min-rows     | Number  | 2        | 最少行数，支持 1 行起步                        |
| max-rows     | Number  | 0        | 0 为不限，高于限制后锁定高度并使用原生内部滚动 |
| auto-height  | Boolean | true     | 自动增高；显式 false 时保持最少行高度          |
| show-grip    | Boolean | true     | outlined / filled 右下角显示两道斜杠           |
| cursor-color | String  | 空字符串 | 覆盖明暗主题的实际光标色                       |

行高为 44rpx，max-rows 小于 min-rows 时以 min-rows 为下限。清空内容后恢复最小高度。line-change 事件透传原生 linechange 的 detail。字数统计会为底角提示预留空间。错误文案保留在边框外部。

### 键盘与聚焦事件

`bind:keyboardheightchange` 原样传出原生 detail（height、duration）。视觉聚焦共用 800ms 兜底与键盘接管逻辑；功能操作区拦截冒泡，避免误触发外层聚焦高亮。


组件支持 --m-textarea-caret-color、cursorColor 属性及全局主题/customStyle 中的文本色变量；cursorColor 显式值优先。

### 平台差异提示

> 在微信小程序 **WebView 渲染模式**下，iOS 真机的原生 `<textarea>` 光标可能保持微信绿（`#07C160`）；CSS `caret-color` 不能保证覆盖原生光标。H5 模拟器的光标效果不能作为真机效果保证。需要自定义原生光标色时，应按 Skyline 的 `cursor-color` 能力接入，并在目标微信客户端和基础库版本验证。

组件仍保留 `cursor-color` 参数和 CSS 光标色设置；它们表达期望样式，不会改变原生平台本身的限制。参见[微信 textarea 组件文档](https://developers.weixin.qq.com/miniprogram/dev/component/textarea.html)。


### 使用说明

支持`variant="outlined | filled | borderless | underlined"`（默认 `outlined`）、`status="error | warning"`（默认空）。聚焦显示柔和光晕，下划线和无边框形态不显示外光晕；校验态保留对应色。旧 `bordered="{{false}}"` 显式映射为无边框，`bordered="{{true}}"` 使用当前 variant。受控值、计数、自动高度、事件保持兼容。


外部样式类见 External Classes 表。

多行文本输入域，支持受控/非受控、字数统计、自适应高度与边框/通栏双模式。

### 组件行为说明

触摸开始立即乐观高亮，保留 800ms 未聚焦兜底，并增加 120ms 早到 blur 保护窗；新的 focus 会取消旧 blur。readonly=true 阻止编辑和乐观聚焦。禁用、只读切换及卸载会清理保护任务。
