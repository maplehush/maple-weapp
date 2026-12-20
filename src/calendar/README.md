# Calendar 日历

单选、多选、日期区间；支持弹窗与内嵌平铺，零外部日期库。

```json
{ "usingComponents": { "m-calendar": "maple-weapp/calendar/index" } }
```
```xml
<m-calendar visible="{{visible}}" type="range" value="{{dates}}" min-date="2024-02-01" max-date="2024-03-31" start-text="入住" end-text="离店" bind:select="onSelect" bind:confirm="onConfirm" bind:visible-change="onVisibleChange" />
<m-calendar use-popup="{{false}}" value="{{date}}" bind:select="onInlineSelect" />
```

| 属性 | 默认值 | 说明 |
| --- | --- | --- |
| visible | false | 弹窗显示，受控；宿主需处理 visible-change |
| use-popup | true | false 为内嵌，无弹窗标题和确认按钮 |
| type | single | single / multiple / range |
| value | null | single 为日期字符串或时间戳，multiple/range 为数组 |
| min-date / max-date | 空字符串 | 最早/最晚日期，含边界 |
| marks | {} | `{ 'YYYY-MM-DD': { bottom?: string, disabled?: boolean } }` |
| title / confirm-text | 选择日期 / 确认 | 弹窗文案 |
| start-text / end-text | 开始 / 结束 | 区间端点角标，优先于 marks |
| first-day-of-week | 0 | 0 周日 / 1 周一 |
| theme / theme-vars | 跟随 ConfigProvider | 显式覆盖弹层主题与 Token |

日期字符串严格接受 YYYY-MM-DD；时间戳包含 0 和负值，按本地时区取日期零点。无效日期不会被默默替换成今天。multiple 去重、排序；range 取最多两个日期并排序，支持同日开始与结束。重新点更早日期会重置起点，完整区间再次点选会开始新范围。无效、越界或 marks 禁用的已传入值会过滤。

| 事件 | detail |
| --- | --- |
| select | `{ value, formatted }`，每次可选日期点击更新草稿 |
| confirm / change | `{ value, formatted }`，点击确认提交 |
| close | 空对象，关闭按钮或遮罩关闭 |
| visible-change | `{ visible: false }` |

single 输出单个本地零点时间戳及 YYYY-MM-DD，multiple/range 输出数组。内嵌模式在 select 中回传 value；弹窗在 confirm 中回传 value。取消不提交，重新打开恢复已确认值。min/max 与 marks 禁止选择端点；区间内部可能包含禁用日（不作为端点），宿主如有特殊业务规则可在确认时校验。反向日期边界没有可选日期，确认保持禁用。

m-class 与 custom-style 应用于日历主体；无需插槽。外观使用主题语义 Token。日期范围变化、角标变化实时更新草稿可选性。


弹窗模式根容器继承外层 Popup 圆角并裁剪，防止头部底色覆盖圆角。
