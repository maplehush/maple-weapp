# Text 文本

七档语义色、图标、格式化文本、多行省略与复制交互。

```json
{ "usingComponents": { "m-text": "maple-weapp/text/index" } }
```

```xml
<m-text mode="price" text="1234567.89" split-decimal="{{true}}" size="48rpx" />
<m-text mode="phone" text="13800138000" encrypt="{{true}}" call="{{true}}" />
<m-text text="点击复制" copyable="{{true}}" />
```

| 属性                                  | 默认值          | 说明                                                               |
| ------------------------------------- | --------------- | ------------------------------------------------------------------ |
| text                                  | 空              | 文本/数值，空展示默认插槽                                          |
| type                                  | default         | default / primary / secondary / muted / success / warning / danger |
| mode                                  | text            | text / price / phone / name / date                                 |
| size / color / bold                   | 空 / 空 / false | 字号（数字按 rpx）、自定义颜色、加粗                               |
| align                                 | left            | left / center / right                                              |
| lines                                 | 0               | 正整数启用多行省略，图标保留同行居中                               |
| decoration                            | none            | none / underline / line-through                                    |
| tabular-nums                          | false           | 等宽数字，price 默认开启                                           |
| encrypt                               | false           | phone / name 视觉脱敏，不改变原始 text                             |
| format                                | YYYY-MM-DD      | 日期 token：YYYY / MM / DD / HH / mm / ss，可重复                  |
| currency / decimals / split-decimal   | ¥ / 2 / false   | 币符、小数位（0–20）、整数/小数大小字同基线                        |
| call                                  | false           | phone 模式点击拨打原始完整号码，优先于复制                         |
| copyable / copy-text                  | false / 空      | 点击复制，默认复制格式化后的展示文本；非空 copy-text 覆写          |
| selectable                            | false           | 原生长按选中                                                       |
| prefix-icon / suffix-icon / icon-size | 空 / 空 / 28rpx | 前后图标，copyable 没有后图标时显示 copy                           |

金额基于 JavaScript Number 与 toFixed，适用于数值展示，不提供高精度金额计算；非法及非有限值按原文显示。日期支持本地 YYYY-MM-DD 或 YYYY/MM/DD（可含时间）、ISO 时区字符串及数字时间戳；10 位量级按秒，其余数值按毫秒，0 有效。带时区输入按设备本地时区显示，本地非法日期不自动滚到下一月，而是保留原文。

姓名按 Unicode 码点脱敏，二字保留首字，多字保留首尾。手机号至少七位时隐藏中间部分；短号保持原文。脱敏为展示处理，不是加密。

click 返回 `{ text: displayText }`；copy 在微信剪贴板成功后返回 `{ text: content }`。拨号及复制由用户点击触发；失败不派发 copy。卸载后忽略异步剪贴板成功回调。默认插槽不做自动文本提取，需复制插槽内容时显式传 copy-text。

m-class、m-class-icon、custom-style 及 --m-text-font-size / --m-text-line-height / --m-text-color 可定制。H5 演示拨号为模拟，复制使用浏览器剪贴板。
