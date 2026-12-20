# Picker 选择器

原生 picker-view 滚轮与底部 Popup，支持单列和多列联动。

```json
{ "usingComponents": { "m-picker": "maple-weapp/picker/index" } }
```
```xml
<m-picker visible="{{visible}}" columns="{{columns}}" value="{{value}}" bind:pick="onPick" bind:confirm="onConfirm" bind:visible-change="onVisibleChange" />
```

| 属性 | 默认值 | 说明 |
| --- | --- | --- |
| visible | false | 受控显示，宿主需处理 visible-change |
| columns | [] | 单列 string/number/MPickerOption 数组，或多列二维数组 |
| value | [] | 已确认值数组，严格匹配选项 value |
| title | 请选择 | 标题 |
| cancel-text / confirm-text | 取消 / 确定 | 操作文字 |

MPickerOption 为 `{ label, value, disabled? }`。禁用项不会成为结果；无有效选项的列会阻止确认。滚动仅修改草稿；重新打开恢复 value。联动时在 pick 回调更新 columns，保留上游草稿并为无匹配值的下游选择首个可用项。

| 事件 | detail |
| --- | --- |
| pick | `{ value, label, items, indexes, column }`，column 为变动列 |
| confirm / change | `{ value, label, items, indexes }` |
| cancel | 空对象 |
| visible-change | `{ visible: false }` |

确认、取消、遮罩关闭均不直接修改 visible；每次关闭只发出一次。外部类：m-class / m-class-header / m-class-confirm / m-class-cancel。custom-style 应用于内容根节点。

弹层默认跟随 ConfigProvider 的当前主题与 Token；可通过 theme / theme-vars 显式覆盖。


滚轮保留原生 picker-view；固定行高 44px，选中行使用圆角留白高亮、加粗文字和主题渐变遮罩，不遮挡触摸。支持 --m-picker-bg、--m-picker-highlight-bg。
