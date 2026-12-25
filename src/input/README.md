# Input 输入框

用于单行文本与数字输入，支持标签、清除按钮、密码显隐、错误态与右侧自定义插槽。

## 引入

```json
{
  "usingComponents": {
    "m-input": "maple-weapp/input/index",
    "m-button": "maple-weapp/button/index"
  }
}
```

## 代码演示

### 基础用法

支持受控 `value`、占位提示与一键清除。

```xml
<m-input
  label="昵称"
  value="{{nickname}}"
  placeholder="请输入昵称"
  clearable="{{true}}"
  bind:change="onNicknameChange"
/>
```

### 密码与后缀插槽

设置 `password` 切换密文输入，通过 `slot="suffix"` 放置发送验证码按钮。

```xml
<m-input
  label="密码"
  value="{{password}}"
  password="{{true}}"
  bind:change="onPasswordChange"
  placeholder="请输入登录密码"
/>
<m-input
  label="验证码"
  value="{{code}}"
  type="number"
  bind:change="onCodeChange"
  placeholder="请输入验证码"
>
  <m-button
    slot="suffix"
    color="primary"
    size="small"
    variant="text"
    bind:click="onSendCode"
  >
    获取验证码
  </m-button>
</m-input>
```

### 错误与禁用态

通过 `error-message` 展示错误提示，通过 `disabled` 禁用输入。

```xml
<m-input
  label="邮箱"
  value="invalid-email"
  status="error"
  error-message="请输入正确的邮箱格式"
/>
<m-input
  label="邀请码"
  value="MAPLE2026"
  disabled="{{true}}"
/>
```

```ts
Page({
  data: { nickname:'',password:'',code:'' },
  onNicknameChange(e:WechatMiniprogram.CustomEvent<{value:string}>) { this.setData({nickname:e.detail.value}); },
  onPasswordChange(e:WechatMiniprogram.CustomEvent<{value:string}>) { this.setData({password:e.detail.value}); },
  onCodeChange(e:WechatMiniprogram.CustomEvent<{value:string}>) { this.setData({code:e.detail.value}); },
  onSendCode() { wx.showToast({title:'已模拟发送验证码',icon:'none'}); },
});
```

## API

### 属性（Props）

| 属性          | 类型             | 默认值       | 说明                                                          |
| ------------- | ---------------- | ------------ | ------------------------------------------------------------- |
| variant       | `String`         | `'outlined'` | outlined / filled / borderless / underlined                   |
| status        | `String`         | `'default'`  | 空字符串 / error / warning；兼容 default                      |
| value         | `String \| null` | `null`       | 受控值 / 非受控默认值                                         |
| default-value | `String`         | `''`         | 受控值 / 非受控默认值                                         |
| label         | `String`         | `''`         | 左侧标题                                                      |
| placeholder   | `String`         | `'请输入'`   | 占位提示文案                                                  |
| type          | `String`         | `'text'`     | 输入类型：`text` / `number` / `idcard` / `digit` / `nickname` |
| password      | `Boolean`        | `false`      | 是否为密码输入（自动附带显隐切换按钮）                        |
| clearable     | `Boolean`        | `false`      | 是否显示一键清除按钮                                          |
| disabled      | `Boolean`        | `false`      | 是否禁用                                                      |
| maxlength     | `Number`         | `140`        | —                                                             |
| prefix-icon   | `String`         | `''`         | 前置图标名                                                    |
| align         | `String`         | `'left'`     | —                                                             |
| tips          | `String`         | `''`         | 底部辅助或错误提示文案                                        |
| bordered      | `Boolean`        | `true`       | 设为 false 使用无边框形态                                     |
| custom-style  | `String`         | `''`         | 根节点内联样式                                                |

### 事件（Events）

| 事件名                      | 参数                | 说明                             |
| --------------------------- | ------------------- | -------------------------------- |
| bind:change                 | `{ value, cursor }` | 输入内容变化时触发               |
| bind:clear                  | `-`                 | 点击清除按钮时触发               |
| bind:focus / blur / confirm | `detail`            | 聚焦 / 失焦 / 点击键盘完成时触发 |

### 插槽与外部样式类

- 插槽：`suffix`

外部样式类见 External Classes 表。

### External Classes

| 类名              | 说明                   |
| :---------------- | :--------------------- |
| `m-class`         | 根节点                 |
| `m-class-content` | 主体内容               |
| `m-class-header`  | 头部 / 标签 / 标题区域 |
| `m-class-icon`    | 图标区域               |

### CSS Variables

| 变量名                  | 默认值                  | 说明         |
| ----------------------- | ----------------------- | ------------ |
| `--m-input-bg`          | `var(--m-bg-container)` | 背景色       |
| `--m-input-label-width` | `148rpx`                | 左侧标签宽度 |

### 光标颜色

原生光标默认跟随主题上下文，浅色使用 `#1D2129`，深色使用 `#F2F3F5`。可用 `cursor-color` 传入原生支持的实际颜色值。

`error-message` 显示在边框外部下方，并随 `status` 使用错误或警示颜色。

### 内边距与聚焦

paddingless 默认为 false。borderless 与 underlined 默认保留 24rpx 水平留白，可设置 paddingless="{{true}}" 嵌入自定义容器。underlined 聚焦时保持透明背景，仅高亮底边。其他有边框形态使用 --m-focus-ring-width（默认 4rpx）及对应状态的 focus-ring。

点击时先乐观高亮，与原生聚焦态合并输出；800ms 内未聚焦则恢复。键盘开始弹起时提前清除兜底，失焦、禁用和卸载时清理状态与定时器。

### 验证码倒计时

```ts
import { createCountdown } from 'maple-weapp';

const countdown = createCountdown({
  duration: 59,
  onTick: (remain) => {
    /* 更新页面剩余秒数，例如 59s */
  },
  onFinish: () => {
    /* 自然结束 */
  },
});
countdown.start();
countdown.isRunning();
countdown.stop();
```

start(customDuration?) 可覆盖时长，默认 59 秒。stop() 停止计时，不触发 onFinish。页面 onUnload 调用 stop 清理。剩余秒数按截止时间计算，支持页面定时器延迟后的校正。

### 键盘与聚焦事件

`bind:keyboardheightchange` 原样传出原生 detail（height、duration）。视觉聚焦共用 800ms 兜底与键盘接管逻辑；功能操作区拦截冒泡，避免误触发外层聚焦高亮。


原生光标默认跟随文本色。支持 --m-input-caret-color（CSS），cursorColor 显式属性优先；全局主题变量和 customStyle 中的该 Token / --m-text-primary 同步到原生 cursor-color。任意外部类上的 CSS 变量由渲染器决定支持，原生光标建议用 cursorColor 或 customStyle 显式配置。


### 使用说明

支持`variant="outlined | filled | borderless | underlined"`，默认 `outlined`；`bordered="{{false}}"` 兼容映射为无边框。`status` 支持 `'' / default / error / warning`。聚焦自动显示光晕，下划线和无边框形态不显示外光晕。受控值、清空、密码、前缀、后缀和提示继续可用。


外部样式类见 External Classes 表。

单行表单输入框，支持受控/非受控、前缀图标、一键清除、密码显隐切换与错误提示。

### 组件行为说明

触摸开始立即乐观高亮，保留 800ms 未聚焦兜底，并增加 120ms 早到 blur 保护窗；新的 focus 会取消旧 blur。readonly=true 阻止编辑和乐观聚焦。禁用、只读切换及卸载会清理保护任务，功能操作区不会误触发容器高亮。
