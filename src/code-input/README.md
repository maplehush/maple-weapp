# CodeInput 验证码输入

## 尺寸与触摸反馈

新增 size=small / medium / large（默认 medium），格子宽高上限分别为 72 / 88 / 104rpx，字号为 32 / 38 / 44rpx，圆角为 12 / 16 / 18rpx。itemWidth、itemHeight、fontSize、radius 支持数字（rpx）和带单位字符串；自定义值优先于尺寸档位，customStyle 中显式 Token 仍可覆盖。

格子可弹性收缩，itemWidth 是最大宽度而非最小宽度；窄容器内限制间距，横向表单推荐 size=small。触摸开始立即显示聚焦边框与光标，早到 blur 受 120ms 保护，真正失焦会在保护窗后收敛。无原生聚焦确认时保留 800ms 兜底；禁用、模式切换、显式 blur 和卸载清理待执行任务。

一个原生 input 接收整段输入，按格展示；支持格式化、掩码、分隔符与自定义键盘。

```json
{ "usingComponents": { "m-code-input": "maple-weapp/code-input/index" } }
```

```xml
<m-code-input value="{{code}}" length="6" formatter="upper" separator="-" bind:change="onChange" bind:complete="onComplete" />
```

| 属性                           | 默认值          | 说明                                                         |
| ------------------------------ | --------------- | ------------------------------------------------------------ |
| value                          | 空              | 受控值，change 后回传                                        |
| length                         | 6               | 1–128 位整数；常用 4 / 6 / 8，超过 6 位紧凑展示              |
| formatter                      | none            | none / upper / lower / number / alphanumeric                 |
| variant                        | outlined        | outlined / filled / underline                                |
| mask                           | false           | true 显示圆点，非空字符串使用自定义掩码                      |
| status / disabled              | default / false | default / error，进入 error 时轻抖；禁用时不接收输入         |
| gutter                         | 16rpx           | 格子间距，数字按 rpx；较大位数请相应缩小间距                 |
| separator / separator-position | 空 / 0          | 默认无分隔，0 自动居中；具体位置取整数，仅在格子之间显示     |
| auto-focus                     | false           | 挂载后请求聚焦                                               |
| use-system-keyboard            | true            | false 不创建原生 input，配合 m-keyboard                      |
| input-type                     | 空              | 默认 number 格式推断为 number，其余 text；可显式覆写原生类型 |

输入先格式化再按字符截断，整段粘贴中的空格/横线会先被 number 等格式过滤。大小写转换后再截断。视觉掩码不会改变 change / complete 中的原值。

| 事件         | detail    | 说明                                                                         |
| ------------ | --------- | ---------------------------------------------------------------------------- |
| change       | { value } | 有效原生输入变化，请回传                                                     |
| complete     | { value } | 值从其他状态变为满格时触发，含虚拟键盘回传；初始满格不触发，重复相同值不触发 |
| focus / blur | { value } | 实际焦点状态变化，各触发一次                                                 |

use-system-keyboard=false 时 focus 通知业务显示虚拟键盘，键盘 change 更新 value；键盘关闭时可调用实例 blur()。触摸开始立即显示活动格，focus 事件仍等原生确认并去重。禁用、切换键盘模式或 blur() 清除活动状态。

```xml
<m-code-input id="code" value="{{value}}" use-system-keyboard="{{false}}" bind:focus="openKeyboard" bind:complete="onComplete" />
<m-keyboard visible="{{visible}}" value="{{value}}" maxlength="6" bind:change="onKeyboardChange" bind:visible-change="onKeyboardVisible" />
```

m-class、m-class-cell、m-class-separator 和 custom-style 用于定制；--m-code-input-* 覆写尺寸、颜色和边框。格子为视觉展示，不是多个原生输入框；不读取短信。系统是否给出短信建议取决于设备、输入法与微信，需 iOS/Android 真机确认。H5 演示的 input 使用 autocomplete=one-time-code。

## 真机光标与重复唤起

原生输入框移到视口外，格子仅显示 CSS 光标，支持 --m-code-input-cursor-color。满格后不显示光标/活动格。再次点击会重新发送原生焦点请求，实际 focus / blur 仍以原生事件为准；禁用、切换键盘或卸载会取消待执行的请求。点击系统完成按钮后同步清除焦点。
保留先格式化再截断的粘贴逻辑；屏外输入框不提供格子上的原生长按菜单，系统键盘粘贴/短信快捷填充入口取决于设备与客户端支持，需真机确认。
