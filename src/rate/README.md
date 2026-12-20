# Rate 评分

支持点击、连续滑动、半星、图标定制与分级文字；value 由宿主更新。

```json
{ "usingComponents": { "m-rate": "maple-weapp/rate/index" } }
```
```xml
<m-rate value="{{score}}" allow-half="{{true}}" texts="{{['极差','失望','一般','满意','惊喜']}}" show-text="{{true}}" bind:change="onScore" />
```

| 属性 | 默认值 | 说明 |
| --- | --- | --- |
| value | 0 | 当前评分 |
| count | 5 | 图标数，整数 1–100 |
| allow-half | false | 半星精度 |
| size / gap | 44rpx / 12rpx | 图标尺寸和间距 |
| icon / color | star / #faad14 | 图标和选中颜色 |
| void-color | 空字符串 | 未选色，默认边框语义色 |
| readonly / disabled | false / false | 不响应交互，禁用态使用禁用颜色 |
| texts / show-text | [] / false | 分级文案和显示开关 |

change detail 为 `{ value }`。每次手势内相同评分去重；按实际图标边界计算半星，间距不计入半星宽度。异步测量结束前离开组件、禁用或改变尺寸会使过期结果失效。m-class、m-class-icon、m-class-text 与 custom-style 可定制样式。
