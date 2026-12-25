# Progress 进度条

用于展示任务或下载的当前完成进度，支持线性与环形进度展示。

## 引入

```json
{
  "usingComponents": {
    "m-progress": "maple-weapp/progress/index"
  }
}
```

## 代码演示

### 基础与语义状态

通过 `percentage` 设置百分比（0–100），通过 `status` 切换成功或异常色。

```xml
<m-progress percentage="{{65}}" />
<m-progress
  percentage="{{100}}"
  status="success"
/>
<m-progress
  percentage="{{40}}"
  status="error"
/>
```

## API

### Props

| 属性         | 类型            | 默认值      | 说明                                           |
| ------------ | --------------- | ----------- | ---------------------------------------------- |
| percentage   | Number          | `0`         | 0–100，四舍五入并限制范围，非有限值按 0 处理   |
| theme        | String          | `'line'`    | line / circle                                  |
| status       | String          | `'default'` | default / normal / success / warning / error / danger            |
| show-info    | Boolean         | `true`      | 显示百分比                                     |
| stroke-width | String / Number | `'12rpx'`   | 线宽，数字自动补 rpx                           |
| size         | String / Number | `'160rpx'`  | 环形直径，数字自动补 rpx |
| color        | String          | `''`        | 自定义填充色                                   |
| track-color  | String          | `''`        | 轨道颜色                                       |
| custom-style | String          | `""`        | 根节点内联样式                                 |

### Events

无。

### Slots

默认插槽：环形进度中央内容，默认显示百分比，受 show-info 控制。

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-content` | 百分比或环形中央内容 |

### CSS Variables

- `--m-progress-color`：见 index.scss 中的语义 token 回退值。
- `--m-progress-stroke`：见 index.scss 中的语义 token 回退值。
- `--m-progress-track-color`：见 index.scss 中的语义 token 回退值。


### 使用说明

展示任务完成进度，支持线形和纯 CSS 环形。

### 组件行为说明

直线和环形进度使用二级透明填充轨道，状态色消费全局成功、警告、危险变量，百分比使用等宽数字。保留 error 状态名称、自定义 color / track-color、尺寸和进度裁剪逻辑。
