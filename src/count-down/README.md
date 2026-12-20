# CountDown 倒计时

结束时间戳校时，后台停止渲染，返回前台立即补偿经过时间。

```json
{ "usingComponents": { "m-count-down": "maple-weapp/count-down/index" } }
```
```xml
<m-count-down id="counter" time="{{60000}}" auto-start="{{false}}" theme="round" bind:change="onChange" bind:finish="onFinish" />
```

| 属性 | 默认值 | 说明 |
| --- | --- | --- |
| time | 0 | 非负毫秒时长，非法值按 0 |
| format | HH:mm:ss | DD / HH / mm / ss / SSS / SS / S 模板，未含 DD 时累计小时 |
| auto-start | true | 初始化和 reset 时自动开始 |
| millisecond | false | 约 30ms 渲染一次；否则按秒对齐 |
| theme | default | default / square / round |
| size | medium | small / medium / large |
| use-slot | false | 用默认插槽替代内置展示 |

实例方法 start() 继续计时、pause() 暂停并保存调用时的精确余量、reset() 恢复 time（尊重 auto-start）。修改 time 等效重置；修改 format 立即重绘。change detail 为 MCountDownTimeData `{ days, hours, minutes, seconds, milliseconds }`；自然运行到零触发 finish，初始/reset 为 0 不触发 finish。

m-class/custom-style 定制根节点。颜色变量：--m-count-down-bg、--m-count-down-color、--m-count-down-sep-color。页面 hide 时停止定时器但保留 deadline；暂停时则冻结余量。毫秒显示属于定时渲染，不能保证设备逐帧精度。
