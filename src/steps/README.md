# Steps 步骤条

支持水平/垂直、数字/圆点、wait/process/finish/error 四态。

```json
{ "usingComponents": { "m-steps": "maple-weapp/steps/index", "m-step-item": "maple-weapp/step-item/index" } }
```
```xml
<m-steps current="{{current}}" readonly="{{false}}" bind:change="onChange"><m-step-item title="提交" content="确认信息"/><m-step-item title="处理"/><m-step-item title="完成"/></m-steps>
```

| Steps 属性 | 默认值 | 说明 |
| --- | --- | --- |
| current | 0 | 从 0 开始的步骤索引；受控 |
| layout | horizontal | horizontal / vertical |
| theme | default | default（数字/图标） / dot |
| current-status | process | 当前步骤 wait / process / finish / error |
| readonly | true | 为 false 时允许点击派发 change |

change detail 为 `{ current: number }`，宿主需更新 current；重复点击当前步骤不重复派发。

| StepItem 属性 | 默认值 | 说明 |
| --- | --- | --- |
| title | 空字符串 | 标题 |
| content | 空字符串 | 描述 |
| icon | 空字符串 | 自定义指示图标，优先于状态图标 |
| status | 空字符串 | 显式覆盖自动状态；未传时之前步骤 finish，之后步骤 wait |

两组件均支持默认插槽、custom-style 与 m-class；子项另支持 m-class-title / m-class-content。父级属性和子项 status 变化都会同步状态。
