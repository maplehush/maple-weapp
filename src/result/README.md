# Result 结果页

用于通用操作结果反馈。theme 支持 default / success / warning / error / waiting，默认 default。兼容 status（非空时优先，info 映射为 default）。

```xml
<m-result status="success" title="提交成功" description="请等待处理" primary-button-text="继续" secondary-button-text="返回" bind:primary-click="onContinue" bind:secondary-click="onBack" />
```

属性：theme、status、image（优先于图标）、icon（自定义图标）、title、description、primaryButtonText、secondaryButtonText。
事件：primary-click、secondary-click。
插槽：image、icon、title、description、extra、actions 与默认内容；对应文字或按钮属性存在时优先使用属性。
外部样式类：m-class、m-class-title、m-class-desc，支持 customStyle 与主题变量。



展台统一为成功、失败、警告、提示、等待中五态，去掉业务金额与订单卡片，提供自定义图标开关。默认各态使用内置 Icon 柔光圆角方徽标（36rpx 圆角、2rpx 语义描边），颜色与柔光背景均消费对应 color / rgb 语义 Token。icon 属性、icon 具名插槽和默认扩展内容插槽保持兼容；不内置任何业务字段。

默认图片/图标直接渲染，不依赖 slot 内部回退内容。自定义 image 具名插槽请开启 use-image-slot；Result 自定义 icon 具名插槽请开启 use-icon-slot。图标提供显式颜色兜底，iOS 展台自定义插画使用本地 PNG。
