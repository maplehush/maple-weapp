# Album 相册

单图自适应宽高比并限制最大尺寸，四图可自动 2×2，多图等分网格，超出数量折叠为 +N；预览始终使用完整高清列表。

```json
{ "usingComponents": { "m-album": "maple-weapp/album/index" } }
```

```xml
<m-album urls="{{photos}}" max-count="9" bind:click="onPhotoClick" />
```

| 属性 | 默认值 | 说明 |
| --- | --- | --- |
| urls | [] | string[] 或 { url, thumb? }[]，url 用于高清预览，thumb 用于展示 |
| column / gap / radius | 3 / 12 / 16 | 多图列数、间距 rpx、圆角 rpx |
| max-count | 9 | 最多显示张数，最小 1，超出末格显示 +N |
| auto-four-grid | true | 显示 4 格时改为 2×2，并限制为容器宽度 72% |
| single-mode | aspectFill | aspectFill / aspectFit |
| single-max-width / single-max-height | 480rpx / 480rpx | 单图最大宽高，支持 CSS 长度 |
| preview | true | 点击调用 wx.previewImage；false 仅派发 click |

单图载入前用 4:3 占位，载入后按实际宽高比计算高度，并受最大宽高限制。长图在 aspectFill 下会裁剪，可用 aspectFit 完整展示。多图为正方形格。空列表不渲染；无效条目过滤，重复 URL 允许，各格使用独立 key。失败图显示占位图标，同一数据的布局调整保留失败态，替换图片后重新加载。

click detail 为 `{ index, item: { url, thumb, failed }, urls }`；index 是过滤后的展示索引，urls 为包含被折叠图片的完整高清数组。异步图片事件校验 key，避免旧图错误污染替换后的图片。外部样式类 m-class、m-class-item，custom-style 定制根。H5 演示使用本地图片与浏览器预览模拟，原生预览和网络图片需微信真机验证。
