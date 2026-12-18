# Progress 进度条

## 阶段 C 升级

直线和环形进度使用二级透明填充轨道，状态色消费全局成功、警告、危险变量，百分比使用等宽数字。保留 error 状态名称、自定义 color / track-color、尺寸和进度裁剪逻辑。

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

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |

## CSS Variables

- `--m-progress-color`：见 index.scss 中的语义 token 回退值。
- `--m-progress-percent`：见 index.scss 中的语义 token 回退值。
- `--m-progress-stroke`：见 index.scss 中的语义 token 回退值。
- `--m-progress-track-color`：见 index.scss 中的语义 token 回退值。
