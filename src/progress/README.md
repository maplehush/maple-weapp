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

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-content` | 百分比或环形中央内容 |

## CSS Variables

- `--m-progress-color`：见 index.scss 中的语义 token 回退值。
- `--m-progress-stroke`：见 index.scss 中的语义 token 回退值。
- `--m-progress-track-color`：见 index.scss 中的语义 token 回退值。

## 环形动画

```xml
<m-progress theme="circle" percentage="{{progress}}" />
<m-progress type="circle" percent="{{progress}}" status="success" />
```

`percentage / theme` 保持兼容；`percent` 非 null 时优先于 percentage，非空 `type` 优先于 theme。error 与 danger 使用危险色，normal 与 default 使用主色。

环形使用两侧裁切与 transform 旋转，单次 setData 更新目标角度和时序，总时长 300ms。跨 50% 时，增长先右后左，回退先左后右；初始值不播放动画。不使用 JS 帧循环或 conic-gradient。实际帧率由设备与微信渲染环境决定。
