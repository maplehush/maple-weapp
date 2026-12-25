# Watermark 水印

基于离屏 Canvas 绘制的内容标识水印层，零交互遮挡，支持文字倾斜角度与透明度定制。

## 引入

```json
{
  "usingComponents": {
    "m-watermark": "maple-weapp/watermark/index"
  }
}
```

## 代码演示

### 局部文字水印

包裹需要保护的内容区域，设置 `content` 即可覆盖水印。

```xml
<m-watermark
  content="maple-weapp"
  rotate="{{-22}}"
  font-color="rgba(128,128,128,0.14)"
>
  <view class="watermark-card">受水印保护的敏感内容区域</view>
</m-watermark>
```

```css
.watermark-card {
  min-height: 440rpx;
  padding: 48rpx;
  border-radius: 24rpx;
  background: var(--m-bg-container);
  box-sizing: border-box;
}
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| content | 任意类型 | `""` | 单行字符串或多行数组，0 值保留 |
| image | String | `""` | 非空时优先绘制图片，支持平台可加载的本地/网络图片 |
| width | Number | `120` | 取值与行为见使用说明 |
| height | Number | `64` | 取值与行为见使用说明 |
| gap-x | Number | `40` | 取值与行为见使用说明 |
| gap-y | Number | `40` | 取值与行为见使用说明 |
| rotate | Number | `-22` | 旋转角度，支持 0，范围 -360 至 360 |
| font-size | Number | `14` | 取值与行为见使用说明 |
| font-color | String | `"rgba(128, 128, 128, 0.2)"` | 取值与行为见使用说明 |
| opacity | Number | `1` | 覆盖层透明度，限制为 0 至 1 |
| z-index | Number | `99` | 取值与行为见使用说明 |
| full-page | Boolean | `false` | 取值与行为见使用说明 |


### 使用说明

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| width / height | Number | 120 / 64 | 水印块大小 px，分别至少 40 / 30，上限 1024 |
| gapX / gapY | Number | 40 / 40 | 间距 px，允许 0，上限 1024 |
| fontSize / fontColor | Number / String | 14 / rgba(128,128,128,0.2) | 字号 px（1 至 256）与字体颜色 |
| zIndex | Number | 99 | 层级 |
| fullPage | Boolean | false | false 包裹局部内容，true 固定全屏覆盖 |
支持默认内容插槽、m-class 和 customStyle。局部模式需要内容具有高度；全屏请挂在页面顶层，避免被祖先 transform/层叠上下文影响。水印是视觉标记，不能防止截图编辑或内容复制。
文字每行最多 2048 字符，最多 32 行；横向文字限制为水印块宽度，多行、旋转可能超出块区域，需调整尺寸/间距。DPR 限制在 1 至 2，且物理像素边长不超过 2048，避免异常参数创建过大画布。图片绘制可能因平台网络域名或格式支持失败。

绘制在 ready 后执行，连续属性变化合并；每次新绘制取消旧图片回调，卸载后不更新视图。空文字清空背景。图片失败不回退文字，发 error，由业务决定下一步。
error 携带 `{code}`：unsupported（无离屏 Canvas）、context-unavailable、image-load-failed、render-failed、export-failed、export-too-large（导出数据超过 900000 字符，需减小尺寸/图片复杂度）。不抛出未捕获异常，也不保留上次错误水印。
优先检测画布实际提供的 toDataURL；不可用或失败时尝试 canvasToTempFilePath，再读取为 Base64，并清理本次产生的临时导出文件。不同客户端导出支持仍需真机确认，失败可通过 error 感知。
H5 全屏模式限定在文档站手机预览内部，不覆盖站点页面。

### 组件行为说明

离屏 Canvas 绘制文字或图片，导出为平铺背景；覆盖层 pointer-events:none，不拦截下方按钮与滚动。
