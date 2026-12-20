# ShareSheet 分享面板

复用 Popup 的底部弹层、遮罩、安全区及主题，支持单行或多行横向滚动选项。

```xml
<m-share-sheet visible="{{visible}}" title="分享给朋友" options="{{options}}" bind:select="onSelect" bind:visible-change="onVisibleChange" />
```

```ts
const options = [
  {
    name: "微信好友",
    icon: "message-circle",
    openType: "share",
    color: "#fff",
    bgColor: "#07c160",
  },
  { name: "复制链接", icon: "link", value: "copy" },
];
// 宿主页必须实现 onShareAppMessage，配置转发内容。
// visible 为受控属性：onVisibleChange 内同步 e.detail.visible。
```

| 属性                          | 默认值      | 说明                                         |
| ----------------------------- | ----------- | -------------------------------------------- |
| visible                       | false       | 受控显示                                     |
| title / description           | 空          | 标题、说明                                   |
| options                       | []          | MShareSheetOption[] 或 MShareSheetOption[][] |
| cancelText                    | 取消        | 空字符串隐藏取消按钮                         |
| overlay / closeOnOverlayClick | true / true | 遮罩与点击遮罩关闭                           |

MShareSheetOption：name、icon 必填；description、openType、color、bgColor、disabled、value 可选。icon 支持库内图标或图片路径。非法条目过滤；行列索引以过滤后的展示结果为准。
事件：select 携带 `{option,rowIndex,index}`，cancel，close 携带 `{trigger:'select'|'cancel'|'overlay'}`，visible-change 携带 `{visible:false}`。一次交互只请求关闭一次，重新 visible=true 后恢复。
颜色传入 Icon 自身，保证组件样式隔离下也生效。外部类 m-class / m-class-header / m-class-cancel，支持 customStyle。
openType 直接交给原生 button，禁用项不触发；微信好友分享须在真机及宿主页 onShareAppMessage 联合验收。其他开放能力的业务回调和参数不在本组件 API 范围，建议使用自定义选项处理。H5 演示只模拟选择，不发送消息、不写入剪贴板或保存图片。
