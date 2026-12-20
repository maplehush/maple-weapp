# Stepper 步进器

## 形态与几何图标

支持 `variant="filled | outlined | joined"`（默认 `filled`）与 `shape="square | circle"`（默认 `square`）。加减按钮使用居中的几何线条。保留 small、min/max、步长、受控值、disable-input。`m-class-active` 作用于当前可操作的加减按钮。

```xml
<m-stepper variant="outlined" min="0" max="10" />
```

数值步进输入，支持边界、小数步长和受控模式。

## 引入

```json
{ "usingComponents": { "m-stepper": "maple-weapp/stepper/index" } }
```

## 代码演示

```xml
<m-stepper />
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

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-content` | 数值输入区域 |
| `m-class-active` | 激活项 / 可操作节点 |

## 连体与圆形示例

```xml
<m-stepper variant="joined" />
<m-stepper shape="circle" custom-style="--m-stepper-btn-bg: transparent; --m-stepper-plus-bg: var(--m-primary-color); --m-stepper-plus-color: #fff;" />
<m-stepper variant="joined" custom-style="--m-stepper-border-color: #059669; --m-stepper-btn-color: #059669; --m-stepper-bg: #ecfdf5;" />
```

## CSS Variables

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
