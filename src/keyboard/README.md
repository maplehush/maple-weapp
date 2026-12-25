# Keyboard 键盘

自定义虚拟数字与身份证安全键盘，常与 `CodeInput` 或金额输入框搭配使用。

## 引入

```json
{
  "usingComponents": {
    "m-keyboard": "maple-weapp/keyboard/index",
    "m-cell": "maple-weapp/cell/index"
  }
}
```

## 代码演示

### 数字键盘

通过 `visible` 控制键盘弹出，监听 `bind:input` 与 `bind:delete`。

```xml
<m-cell
  title="弹出数字键盘"
  value="{{val}}"
  is-link="{{true}}"
  bind:click="onOpen"
/>

<m-keyboard
  visible="{{visible}}"
  type="number"
  layout="standard"
  value="{{val}}"
  overlay="{{true}}"
  show-safe-badge="{{true}}"
  bind:input="onInput"
  bind:delete="onDelete"
  bind:close="onClose"
/>
```

```ts
Page({
  data:{val:'',visible:false},
  onOpen() {this.setData({visible:true});},
  onInput(e:WechatMiniprogram.CustomEvent<{value:string}>) {this.setData({val:e.detail.value});},
  onDelete(e:WechatMiniprogram.CustomEvent<{value:string}>) {this.setData({val:e.detail.value});},
  onClose() {this.setData({visible:false});},
});
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| visible | Boolean | `false` | 取值与行为见使用说明 |
| value | String | `""` | 取值与行为见使用说明 |
| type | String | `"number"` | number / digit（小数点）/ idcard（X）/ plate（省市与字符）/ random（数字乱序） |
| layout | String | `"compact"` | compact 右侧删除/确认；standard 标准 3×4 |
| title | String | `""` | 取值与行为见使用说明 |
| confirm-text | String | `"确认"` | 取值与行为见使用说明 |
| maxlength | Number | `-1` | 最大字符数，负数不限；0 禁止输入 |
| overlay | Boolean | `false` | 显示遮罩并锁定背景滚动 |
| close-on-overlay-click | Boolean | `true` | 点击遮罩请求关闭 |
| haptics | Boolean | `true` | 有效按键轻震动 |
| show-safe-badge | Boolean | `false` | 显示视觉护盾标识 |


### 使用说明

宿主在 change 中回传 value，在 visible-change 中回传 visible。使用可点击的文本回显框可避免唤起系统键盘。连续按键通过内部暂存衔接尚未回传的输入；宿主仍须同步最终值。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| visible / value | Boolean / String | false / 空 | 受控显示及输入值 |
| title / confirm-text | String | 空 / 确认 | 标题及确认文案 |
| theme / theme-vars | 任意类型 | 继承全局配置 | Portal 内主题及品牌变量覆写 |
随机模式在每次打开或可见时切换到 random 时重排，输入回传不会重排。随机数字排列与护盾属于 UI 能力，不提供加密或敏感输入保护。车牌初始空值显示省市，选择后切换字符；删除为空回到省市，也可手动切换。

| 事件 | detail | 说明 |
| --- | --- | --- |
| input | { key, value } | 有效字符输入 |
| change | { value } | 输入或删除，请回传 value |
| delete | { value } | 有效退格 |
| confirm | { value } | 右侧确认或 standard / plate 顶部确认 |
| visible-change | { visible: false } | 请求关闭 |
| close | 空 | 每次打开最多一次关闭通知 |

确认先触发 confirm，再请求关闭；compact 顶部下箭头仅关闭。不可见或已请求关闭时忽略按键。header 插槽覆盖左侧标题区。m-class、m-class-header、m-class-key 定制根、头部、字符按键；custom-style 定制根。颜色变量 --m-keyboard-bg、--m-keyboard-key-bg。按压高亮使用原生 hover-class，不用 setData。默认无遮罩通过 Popup 的 lock-scroll=false 开启背景触摸穿透，手势与安全区仍需真机确认。

### 组件行为说明

受控虚拟键盘，提供 number / digit / idcard / plate / random 五种模式及 compact / standard 两套布局。默认无遮罩，键盘之外可继续操作和滚动页面。
