# Stepper 步进器

由加减按钮与输入框组成，常用于商品数量增减或数值微调。

## 引入

```json
{
  "usingComponents": {
    "m-stepper": "maple-weapp/stepper/index"
  }
}
```

## 代码演示

### 基础用法

通过 `min`、`max`、`step` 限制数值范围与步长。

```xml
<m-stepper
  value="{{count}}"
  min="{{1}}"
  max="{{10}}"
  step="{{1}}"
  bind:change="onChange"
/>
```

### 禁用状态

设置 `disabled` 禁止加减与手动输入。

```xml
<m-stepper
  value="{{2}}"
  disabled="{{true}}"
/>
```

```ts
Page({ data:{count:1}, onChange(e:WechatMiniprogram.CustomEvent<{value:number}>) {this.setData({count:e.detail.value});} });
```

## API

### Props

| 属性          | 类型    | 默认值     | 说明                                           |
| ------------- | ------- | ---------- | ---------------------------------------------- |
| variant | `String` | `'filled'` | filled / outlined / joined |
| shape | String | square | square / circle |
| value         | 任意值  | `null`     | 受控数值；null 表示非受控                      |
| default-value | Number  | `1`        | 非受控初始值                                   |
| min           | Number  | `0`        | 最小值                                         |
| max           | Number  | `99`       | 最大值                                         |
| step          | Number  | `1`        | 正数步长，无效时回退为 1                       |
| disabled      | Boolean | `false`    | 禁用交互                                       |
| disable-input | Boolean | `false`    | 禁止手动输入，保留加减操作                     |
| size          | String  | `'medium'` | small / medium |
| custom-style  | String  | `""`       | 根节点内联样式                                 |

### Events

`change`：`{ value: number }`。受控时等待外部回传。

### Slots

无。

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-content` | 数值输入区域 |
| `m-class-active` | 激活项 / 可操作节点 |

### CSS Variables

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| --m-stepper-gap | 8rpx | 按钮与输入框间距；joined 为 0 |
| --m-stepper-btn-size | 56rpx | 按钮与输入框高度 |
| --m-stepper-size | 56rpx；small 为 46rpx | 兼容旧尺寸变量，优先使用 btn-size |
| --m-stepper-radius | 12rpx；joined 为 14rpx | 圆角 |
| --m-stepper-btn-bg | fill-color-2；joined 透明 | 按钮背景 |
| --m-stepper-btn-color | text-primary | 按钮前景 |
| --m-stepper-plus-bg | btn-bg | 加号按钮独立背景 |
| --m-stepper-plus-color | btn-color | 加号按钮独立前景 |
| --m-stepper-input-width | 76rpx；circle 为 64rpx | 输入框宽度 |
| --m-stepper-input-bg | fill-color-1；joined/circle 透明 | 输入背景 |
| --m-stepper-input-color | text-primary | 输入前景 |
| --m-stepper-border-color | border-level-2-color | 描边与分隔线 |
| --m-stepper-bg | bg-container | 连体整体背景 |

语义默认值引用同名的 `--m-*` 主题变量。禁用状态使用统一 disabled Token。

### 组件行为说明

Stepper 步进器组件，具体能力见下方演示与 API。
