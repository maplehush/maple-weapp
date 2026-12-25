# CodeInput 验证码输入

用于短信验证码或支付密码的格子输入组件，支持明文与密文圆点模式。

## 引入

```json
{
  "usingComponents": {
    "m-code-input": "maple-weapp/code-input/index"
  }
}
```

## 代码演示

### 6 位短信验证码

通过 `length` 指定格子数量，输满后自动触发 `bind:complete`。

```xml
<m-code-input
  value="{{code}}"
  length="{{6}}"
  formatter="number"
  bind:change="onChange"
  bind:complete="onFinish"
/>
```

### 密文密码模式

设置 `mask` 将已输入的数字隐藏为圆点。

```xml
<m-code-input
  value="{{pin}}"
  length="{{4}}"
  mask="{{true}}"
  formatter="number"
  bind:change="onPinChange"
/>
```

```ts
Page({
  data:{code:'',pin:''},
  onChange(e:WechatMiniprogram.CustomEvent<{value:string}>) {this.setData({code:e.detail.value});},
  onPinChange(e:WechatMiniprogram.CustomEvent<{value:string}>) {this.setData({pin:e.detail.value});},
  onFinish() {wx.showToast({title:'验证码输入完成',icon:'success'});},
});
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| size | String | `"medium"` | 取值与行为见使用说明 |
| item-width | 任意类型 | `""` | 取值与行为见使用说明 |
| item-height | 任意类型 | `""` | 取值与行为见使用说明 |
| font-size | 任意类型 | `""` | 取值与行为见使用说明 |
| radius | 任意类型 | `""` | 取值与行为见使用说明 |
| value | String | `""` | 受控值，change 后回传 |
| length | Number | `6` | 1–128 位整数；常用 4 / 6 / 8，超过 6 位紧凑展示 |
| variant | String | `"outlined"` | outlined / filled / underline |
| formatter | String | `"none"` | none / upper / lower / number / alphanumeric |
| mask | 任意类型 | `false` | true 显示圆点，非空字符串使用自定义掩码 |
| status | String | `"default"` | 取值与行为见使用说明 |
| disabled | Boolean | `false` | 取值与行为见使用说明 |
| gutter | 任意类型 | `"16rpx"` | 格子间距，数字按 rpx；较大位数请相应缩小间距 |
| separator | String | `""` | 取值与行为见使用说明 |
| separator-position | Number | `0` | 取值与行为见使用说明 |
| auto-focus | Boolean | `false` | 挂载后请求聚焦 |
| use-system-keyboard | Boolean | `true` | false 不创建原生 input，配合 m-keyboard |
| input-type | String | `""` | 默认 number 格式推断为 number，其余 text；可显式覆写原生类型 |

### 真机光标与重复唤起

原生输入框移到视口外，格子仅显示 CSS 光标，支持 --m-code-input-cursor-color。满格后不显示光标/活动格。再次点击会重新发送原生焦点请求，实际 focus / blur 仍以原生事件为准；禁用、切换键盘或卸载会取消待执行的请求。点击系统完成按钮后同步清除焦点。
保留先格式化再截断的粘贴逻辑；屏外输入框不提供格子上的原生长按菜单，系统键盘粘贴/短信快捷填充入口取决于设备与客户端支持，需真机确认。

### 组件行为说明

CodeInput 验证码输入组件，具体能力见下方演示与 API。
