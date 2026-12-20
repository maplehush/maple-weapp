# Popover 弹出气泡

包裹触发元素，展开后测量触发区域和气泡尺寸，按指定方位对齐。内置深浅主题、箭头、文本与操作列表。

```json
{ "usingComponents": { "m-popover": "maple-weapp/popover/index" } }
```

```xml
<m-popover visible="{{visible}}" placement="bottom-start" theme="light" actions="{{actions}}" bind:visible-change="onVisibleChange" bind:select="onSelect">
  <m-button>操作菜单</m-button>
</m-popover>
```

| 属性 | 默认值 | 说明 |
| --- | --- | --- |
| visible | false | 受控显示，宿主在 visible-change 更新 |
| placement | top | top / bottom / left / right，各支持 -start、-end，共 12 方位 |
| theme | dark | dark / light |
| content | 空 | 纯文本内容 |
| actions | [] | `{ text, icon?, disabled?, value? }[]` |
| show-arrow | true | 显示小三角 |
| close-on-outside | true | 外部透明层关闭 |

默认插槽为触发区，content 具名插槽为自定义内容；优先级 actions > content 属性 > content 插槽。select detail 为 `{ action, index }`，禁用操作不触发；选择后请求关闭。visible-change detail 为 `{ visible }`。m-class/custom-style 定制根节点，m-class-content 定制气泡。

初次展开、内容/主题/方位变化及窗口 resize 时重新测量，异步返回不会覆盖新状态。插槽内容尺寸变化后可调用实例 reposition()。气泡跟随触发区相对定位，不自动翻转或避让屏幕边缘；给所选方位预留空间，并避免父容器裁切。
