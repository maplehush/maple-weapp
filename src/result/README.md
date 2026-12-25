# Result 结果页

用于反馈支付成功、提交失败或审核中等关键操作结果。

## 引入

```json
{
  "usingComponents": {
    "m-result": "maple-weapp/result/index",
    "m-button": "maple-weapp/button/index"
  }
}
```

## 代码演示

### 成功与异常结果

通过 `theme` 设置状态图标，通过插槽配置底部操作按钮。

```xml
<m-result
  theme="success"
  title="提交成功"
  description="我们将在 1 个工作日内完成审核并通知您。"
>
  <m-button
    slot="actions"
    bind:click="onReturn"
    color="primary"
    size="small"
  >
    返回首页
  </m-button>
</m-result>
```

```ts
Page({
  onReturn() {
    wx.showToast({ title: '返回首页', icon: 'none' });
  },
});
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| use-image-slot | Boolean | `false` | 取值与行为见使用说明 |
| use-icon-slot | Boolean | `false` | 取值与行为见使用说明 |
| theme | String | `"default"` | 结果主题：default / success / warning / error / waiting |
| status | String | `""` | 兼容旧属性 status（若传入非空则优先使用） |
| icon | String | `""` | 自定义图标名 |
| image | String | `""` | 自定义插画图片地址（优先级高于 icon） |
| title | String | `""` | 取值与行为见使用说明 |
| description | String | `""` | 取值与行为见使用说明 |
| primary-button-text | String | `""` | 取值与行为见使用说明 |
| secondary-button-text | String | `""` | 取值与行为见使用说明 |


### 使用说明

属性：theme、status、image（优先于图标）、icon（自定义图标）、title、description、primaryButtonText、secondaryButtonText。
事件：primary-click、secondary-click。
插槽：image、icon、title、description、extra、actions 与默认内容；对应文字或按钮属性存在时优先使用属性。
外部样式类：m-class、m-class-title、m-class-desc，支持 customStyle 与主题变量。


展台统一为成功、失败、警告、提示、等待中五态，去掉业务金额与订单卡片，提供自定义图标开关。默认各态使用内置 Icon 柔光圆角方徽标（36rpx 圆角、2rpx 语义描边），颜色与柔光背景均消费对应 color / rgb 语义 Token。icon 属性、icon 具名插槽和默认扩展内容插槽保持兼容；不内置任何业务字段。

默认图片/图标直接渲染，不依赖 slot 内部回退内容。自定义 image 具名插槽请开启 use-image-slot；Result 自定义 icon 具名插槽请开启 use-icon-slot。图标提供显式颜色兜底，iOS 展台自定义插画使用本地 PNG。

### 组件行为说明

用于通用操作结果反馈。theme 支持 default / success / warning / error / waiting，默认 default。兼容 status（非空时优先，info 映射为 default）。
