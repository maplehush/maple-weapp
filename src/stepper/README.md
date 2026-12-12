# Stepper 步进器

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
| value         | 任意值  | `null`     | 受控数值；null 表示非受控                      |
| default-value | Number  | `1`        | 非受控初始值                                   |
| min           | Number  | `0`        | 最小值                                         |
| max           | Number  | `99`       | 最大值                                         |
| step          | Number  | `1`        | 正数步长，无效时回退为 1                       |
| disabled      | Boolean | `false`    | 禁用交互                                       |
| disable-input | Boolean | `false`    | 禁止手动输入，保留加减操作                     |
| size          | String  | `'medium'` | 尺寸；Stepper 为 small/medium，Progress 为直径 |
| custom-style  | String  | `""`       | 根节点内联样式                                 |

### Events

`change`：`{ value: number }`。受控时等待外部回传。

### Slots

无。

### CSS Variables

- `--m-stepper-btn-bg`：见 index.scss 中的语义 token 回退值。
- `--m-stepper-input-bg`：见 index.scss 中的语义 token 回退值。
- `--m-stepper-size`：见 index.scss 中的语义 token 回退值。
