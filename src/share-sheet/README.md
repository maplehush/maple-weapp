# ShareSheet 分享面板

用于展示多渠道分享入口的底部面板，支持单行或多行横向滚动图标排布。

## 引入

```json
{
  "usingComponents": {
    "m-share-sheet": "maple-weapp/share-sheet/index",
    "m-cell-group": "maple-weapp/cell-group/index",
    "m-cell": "maple-weapp/cell/index"
  }
}
```

## 代码演示

### 基础分享面板

传入 `options` 分享渠道数组，点击渠道触发 `bind:select`。

```xml
<m-cell-group inset="{{true}}">
  <m-cell
    title="唤起分享面板"
    is-link="{{true}}"
    bind:click="onOpenShare"
  />
</m-cell-group>

<m-share-sheet
  visible="{{visible}}"
  title="立即分享给好友"
  options="{{shareOptions}}"
  bind:select="onSelect"
  bind:cancel="onCancel"
/>
```

```ts
import type { MShareSheetOption } from 'maple-weapp/share-sheet/types';
Page({
  data: {
    visible: false,
    shareOptions: [
      {
        name: '微信好友',
        icon: 'message-circle',
        openType: 'share',
        color: '#fff',
        bgColor: '#07c160',
      },
      { name: '朋友圈', icon: 'share-2', color: '#fff', bgColor: '#07c160' },
      { name: '复制链接', icon: 'link' },
      { name: '生成海报', icon: 'image' },
    ] as MShareSheetOption[],
  },
  onOpenShare() {
    this.setData({ visible: true });
  },
  onSelect(e: WechatMiniprogram.CustomEvent<{ option: MShareSheetOption }>) {
    this.setData({ visible: false });
    wx.showToast({ title: '选择：' + e.detail.option.name, icon: 'none' });
  },
  onCancel() {
    this.setData({ visible: false });
  },
});
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| visible | Boolean | `false` | 受控显示 |
| title | String | `""` | 取值与行为见使用说明 |
| description | String | `""` | 取值与行为见使用说明 |
| options | Array | `[]` | MShareSheetOption[] 或 MShareSheetOption[][] |
| cancel-text | String | `"取消"` | 取值与行为见使用说明 |
| overlay | Boolean | `true` | 取值与行为见使用说明 |
| close-on-overlay-click | Boolean | `true` | 取值与行为见使用说明 |


### 使用说明

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| title / description | String | 空 | 标题、说明 |
| cancelText | String | 取消 | 空字符串隐藏取消按钮 |
| overlay / closeOnOverlayClick | Boolean | true / true | 遮罩与点击遮罩关闭 |
MShareSheetOption：name、icon 必填；description、openType、color、bgColor、disabled、value 可选。icon 支持库内图标或图片路径。非法条目过滤；行列索引以过滤后的展示结果为准。
事件：select 携带 `{option,rowIndex,index}`，cancel，close 携带 `{trigger:'select'|'cancel'|'overlay'}`，visible-change 携带 `{visible:false}`。一次交互只请求关闭一次，重新 visible=true 后恢复。
颜色传入 Icon 自身，保证组件样式隔离下也生效。外部类 m-class / m-class-header / m-class-cancel，支持 customStyle。
openType 直接交给原生 button，禁用项不触发；微信好友分享须在真机及宿主页 onShareAppMessage 联合验收。其他开放能力的业务回调和参数不在本组件 API 范围，建议使用自定义选项处理。H5 演示只模拟选择，不发送消息、不写入剪贴板或保存图片。

### 组件行为说明

复用 Popup 的底部弹层、遮罩、安全区及主题，支持单行或多行横向滚动选项。
