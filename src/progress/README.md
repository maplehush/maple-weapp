# Progress 进度条

展示任务完成进度，支持线形和纯 CSS 环形。

## 引入

```json
{ "usingComponents": { "m-progress": "maple-weapp/progress/index" } }
```

## 代码演示

```xml
<m-progress />
```

## API

### Props

| 属性         | 类型            | 默认值      | 说明                                           |
| ------------ | --------------- | ----------- | ---------------------------------------------- |
| percentage   | Number          | `0`         | 0–100，四舍五入并限制范围，非有限值按 0 处理   |
| theme        | String          | `'line'`    | line / circle                                  |
| status       | String          | `'default'` | default / success / warning / error            |
| show-info    | Boolean         | `true`      | 显示百分比                                     |
| stroke-width | String / Number | `'12rpx'`   | 线宽，数字自动补 rpx                           |
| size         | String / Number | `'160rpx'`  | 尺寸；Stepper 为 small/medium，Progress 为直径 |
| color        | String          | `''`        | 自定义填充色                                   |
| track-color  | String          | `''`        | 轨道颜色                                       |
| custom-style | String          | `""`        | 根节点内联样式                                 |

### Events

无。

### Slots

无。

### CSS Variables

- `--m-progress-color`：见 index.scss 中的语义 token 回退值。
- `--m-progress-percent`：见 index.scss 中的语义 token 回退值。
- `--m-progress-stroke`：见 index.scss 中的语义 token 回退值。
- `--m-progress-track-color`：见 index.scss 中的语义 token 回退值。
