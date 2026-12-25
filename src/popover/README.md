# Popover 弹出气泡

依附于触发元素的轻量气泡浮层，支持暗色/浅色主题与多方向定位。

## 引入

```json
{
  "usingComponents": {
    "m-popover": "maple-weapp/popover/index",
    "m-button": "maple-weapp/button/index"
  }
}
```

## 代码演示

### 基础气泡与深浅主题

通过 `content` 设置气泡文案，`placement` 控制弹出方位，`theme` 切换深浅外观。

```xml
<m-popover
  visible="{{visible}}"
  placement="top"
  theme="dark"
  content="这是一条气泡提示"
  bind:visible-change="onVisibleChange"
>
  <m-button
    color="primary"
    size="small"
  >
    深色顶部气泡
  </m-button>
</m-popover>
<m-popover
  visible="{{lightVisible}}"
  placement="bottom"
  theme="light"
  content="这是一条气泡提示"
  bind:visible-change="onLightVisibleChange"
>
  <m-button
    color="primary"
    size="small"
  >
    浅色底部气泡
  </m-button>
</m-popover>
```

```ts
Page({
  data: { visible: false, lightVisible: false },
  onVisibleChange(e: WechatMiniprogram.CustomEvent<{ visible: boolean }>) {
    this.setData({ visible: e.detail.visible });
  },
  onLightVisibleChange(e: WechatMiniprogram.CustomEvent<{ visible: boolean }>) {
    this.setData({ lightVisible: e.detail.visible });
  },
});
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| visible | Boolean | `false` | 受控显示，宿主在 visible-change 更新 |
| placement | String | `"top"` | top / bottom / left / right，各支持 -start、-end，共 12 方位 |
| theme | String | `"dark"` | dark / light |
| content | String | `""` | 纯文本内容 |
| actions | Array | `[]` | `{ text, icon?, disabled?, value? }[]` |
| show-arrow | Boolean | `true` | 显示小三角 |
| close-on-outside | Boolean | `true` | 外部透明层关闭 |


### 使用说明


默认插槽为触发区，content 具名插槽为自定义内容；优先级 actions > content 属性 > content 插槽。select detail 为 `{ action, index }`，禁用操作不触发；选择后请求关闭。visible-change detail 为 `{ visible }`。m-class/custom-style 定制根节点，m-class-content 定制气泡。

初次展开、内容/主题/方位变化及窗口 resize 时重新测量，异步返回不会覆盖新状态。插槽内容尺寸变化后可调用实例 reposition()。气泡跟随触发区相对定位，不自动翻转或避让屏幕边缘；给所选方位预留空间，并避免父容器裁切。

### 组件行为说明

包裹触发元素，展开后测量触发区域和气泡尺寸，按指定方位对齐。内置深浅主题、箭头、文本与操作列表。
