# DateTimePicker 时间选择器

基于原生滚轮，支持日期、年月、时间和完整日期时间。

```json
{ "usingComponents": { "m-date-time-picker": "maple-weapp/date-time-picker/index" } }
```
```xml
<m-date-time-picker visible="{{visible}}" mode="datetime" value="2026-12-18 14:30" start="2026-12-01 09:00" end="2026-12-31 18:00" bind:confirm="onConfirm" bind:visible-change="onVisibleChange" />
```

| 属性 | 默认值 | 说明 |
| --- | --- | --- |
| mode | date | date / year-month / time / datetime |
| value | 空字符串 | 对应格式字符串或本地时间毫秒时间戳；空值使用当前时间 |
| start-year / end-year | 当前年 - 10 / + 10 | 年份范围，1–9999 |
| start / end | 空字符串 | 精确起止边界，同模式格式或时间戳，与年份范围共同生效 |
| visible | false | 受控显示 |
| title | 选择时间 | 标题 |
| cancel-text / confirm-text | 取消 / 确定 | 操作文字 |

输出格式依次为 YYYY-MM-DD / YYYY-MM / HH:mm / YYYY-MM-DD HH:mm。闰年含世纪规则；切换月份保留日并钳制到 28/29/30/31。边界随上游年/月/日/时实时收窄后续列；反向范围按起点收敛为单一值，time 不支持跨午夜区间。字符串通过数字字段解析，避免 iOS 日期字符串兼容差异。使用本地时区。

pick 仅返回草稿 `{ value }`；confirm、change 返回最终 `{ value }`。cancel 和 visible-change 与 Picker 相同，宿主需回传 visible。m-class / custom-style 定制内容根节点。

弹层默认跟随 ConfigProvider 的当前主题与 Token；可通过 theme / theme-vars 显式覆盖。


滚轮与 Picker 统一：44px 行高、无默认细线、圆角胶囊高亮、选中项加粗与主题渐变。支持 --m-dt-picker-bg、--m-dt-picker-highlight-bg，原生惯性选择及日期范围规则保留。
