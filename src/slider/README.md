# Slider 滑动选择器

使用 WXS 视图层 setStyle 更新轨道和滑块，支持单值与双滑块区间。

```json
{ "usingComponents": { "m-slider": "maple-weapp/slider/index" } }
```
```xml
<m-slider value="{{rangeValue}}" range="{{true}}" min="0" max="100" step="10" bind:drag="onDrag" bind:change="onChange" />
```

| 属性 | 默认值 | 说明 |
| --- | --- | --- |
| value | 0 | 单值 number；range 为 [start,end] |
| min / max / step | 0 / 100 / 1 | 范围与正数步长，支持小数；非法范围归一化 |
| range | false | 双滑块区间 |
| show-tooltip | true | 拖动时显示气泡 |
| show-value | false | 显示极值 |
| disabled | false | 禁用拖动 |
| active-color | 空字符串 | 轨道选中色 |

拖动时 drag detail 为 `{ value }`，结束时 change 返回最终值；区间输出始终升序。宿主在 change 更新 value。交叉拖动时 WXS 保留物理手柄与各自气泡的对应关系，结束后归一化。触摸取消恢复传入值；禁用或改变范围时中止拖动。相同步长值不重复派发 drag。小数按最多十位小数舍入，避免浮点尾差。

拖动期间 value 回传不覆盖当前物理手柄；范围等约束变化会立即应用。轨道 ready、页面 show/resize 与拖动开始时测量，布局动态移动后可调用实例 `_measureTrack()` 刷新。m-class 与 custom-style 定制根节点。WXS 事件响应需兼容的微信基础库，真机帧率取决于设备；H5 文档演示为浏览器交互模拟。
