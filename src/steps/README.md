# Steps 步骤条

用于展示多步骤流程的当前进度，支持水平与垂直两种布局方向。

## 引入

```json
{
  "usingComponents": {
    "m-steps": "maple-weapp/steps/index",
    "m-step-item": "maple-weapp/step-item/index",
    "m-button": "maple-weapp/button/index"
  }
}
```

## 代码演示

### 水平步骤条

通过 `current` 指定当前激活步骤索引（从 `0` 开始）。

```xml
<m-steps current="{{current}}">
  <m-step-item title="提交订单" />
  <m-step-item title="商家发货" />
  <m-step-item title="确认收货" />
</m-steps>
<m-button bind:click="onNext">
  {{current === 2 ? '重新开始' : '下一步'}}
</m-button>
```

### 垂直步骤条

设置 `layout="vertical"` 展示物流或审批时间线。

```xml
<m-steps
  current="{{1}}"
  layout="vertical"
>
  <m-step-item
    title="订单已签收"
    content="2026-12-21 10:30"
  />
  <m-step-item
    title="正在派件中"
    content="2026-12-21 08:15"
  />
  <m-step-item
    title="包裹已揽收"
    content="2026-12-20 19:00"
  />
</m-steps>
```

```ts
Page({
  data: { current: 0 },
  onNext() { this.setData({current:(this.data.current+1)%3}); },
});
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| current | Number | `0` | 从 0 开始的步骤索引；受控 |
| layout | String | `"horizontal"` | horizontal / vertical |
| theme | String | `"default"` | default（数字/图标） / dot |
| current-status | String | `"process"` | 当前步骤 wait / process / finish / error |
| readonly | Boolean | `true` | 为 false 时允许点击派发 change |


### 使用说明


change detail 为 `{ current: number }`，宿主需更新 current；重复点击当前步骤不重复派发。

| StepItem 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| title | String | 空字符串 | 标题 |
| content | String | 空字符串 | 描述 |
| icon | String | 空字符串 | 自定义指示图标，优先于状态图标 |
| status | String | 空字符串 | 显式覆盖自动状态；未传时之前步骤 finish，之后步骤 wait |
两组件均支持默认插槽、custom-style 与 m-class；子项另支持 m-class-title / m-class-content。父级属性和子项 status 变化都会同步状态。

### 组件行为说明

支持水平/垂直、数字/圆点、wait/process/finish/error 四态。
