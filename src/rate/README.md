# Rate 评分

用于对服务或内容进行星级打分与只读展示，支持半星与自定义数量。

## 引入

```json
{
  "usingComponents": {
    "m-rate": "maple-weapp/rate/index"
  }
}
```

## 代码演示

### 基础评分与半星

设置 `allow-half` 支持 0.5 分精细打分。

```xml
<m-rate
  value="{{score}}"
  allow-half="{{true}}"
  bind:change="onChange"
/>
```

### 只读与禁用

设置 `readonly` 仅用于分数展示，不可点击修改。

```xml
<m-rate
  value="{{4.5}}"
  allow-half="{{true}}"
  readonly="{{true}}"
/>
```

```ts
Page({ data:{score:3.5}, onChange(e:WechatMiniprogram.CustomEvent<{value:number}>) {this.setData({score:e.detail.value});} });
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| value | Number | `0` | 当前评分 |
| count | Number | `5` | 图标数，整数 1–100 |
| allow-half | Boolean | `false` | 半星精度 |
| size | String | `"44rpx"` | 取值与行为见使用说明 |
| gap | String | `"12rpx"` | 取值与行为见使用说明 |
| icon | String | `"star"` | 取值与行为见使用说明 |
| color | String | `"#faad14"` | 取值与行为见使用说明 |
| void-color | String | `""` | 未选色，默认边框语义色 |
| readonly | Boolean | `false` | 取值与行为见使用说明 |
| disabled | Boolean | `false` | 取值与行为见使用说明 |
| texts | Array | `[]` | 取值与行为见使用说明 |
| show-text | Boolean | `false` | 取值与行为见使用说明 |


### 使用说明

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| size / gap | String | 44rpx / 12rpx | 图标尺寸和间距 |
| icon / color | String | star / #faad14 | 图标和选中颜色 |
| readonly / disabled | Boolean | false / false | 不响应交互，禁用态使用禁用颜色 |
| texts / show-text | Array / Boolean | [] / false | 分级文案和显示开关 |
change detail 为 `{ value }`。每次手势内相同评分去重；按实际图标边界计算半星，间距不计入半星宽度。异步测量结束前离开组件、禁用或改变尺寸会使过期结果失效。m-class、m-class-icon、m-class-text 与 custom-style 可定制样式。

### 组件行为说明

支持点击、连续滑动、半星、图标定制与分级文字；value 由宿主更新。
