# Grid 宫格

用于在水平方向把页面等分为多个宫格入口，常用于首页金刚区与功能导航。

## 引入

```json
{
  "usingComponents": {
    "m-grid": "maple-weapp/grid/index",
    "m-grid-item": "maple-weapp/grid-item/index"
  }
}
```

## 代码演示

### 四列功能宫格

通过 `column` 设置列数，支持图标与徽标。

```xml
<m-grid
  column="{{4}}"
  border="{{false}}"
>
  <m-grid-item
    icon="house"
    bind:click="onGridClick"
    text="首页"
  />
  <m-grid-item
    icon="search"
    bind:click="onGridClick"
    text="搜索"
  />
  <m-grid-item
    icon="bell"
    bind:click="onGridClick"
    text="消息"
    badge="3"
  />
  <m-grid-item
    icon="settings"
    bind:click="onGridClick"
    text="设置"
  />
</m-grid>
```

```ts
Page({
  onGridClick(e: WechatMiniprogram.CustomEvent<{ text: string }>) {
    wx.showToast({ title: e.detail.text, icon: 'none' });
  },
});
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| column | Number | `4` | 整数列数，限制为 1–24 |
| gutter | Number | `0` | 非负间距 rpx |
| border | Boolean | `true` | 显示边框；有间距时为独立卡片边框 |
| square | Boolean | `false` | 正方形单元格 |
| direction | String | `"vertical"` | vertical / horizontal |
| clickable | Boolean | `true` | 控制按压反馈，不拦截 click 事件 |


### 使用说明


| GridItem 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| text / description | 任意类型 | 空字符串 | 标题 / 描述 |
| icon / icon-color | 任意类型 | 空字符串 | 图标与颜色 |
| icon-size | String | 48rpx | 图标尺寸 |
| badge | String | 空字符串 | 徽标文本 |
| dot | Boolean | false | 红点优先于 badge |
GridItem 的 click detail 为 `{ text }`。Grid 默认插槽放子项；GridItem 默认插槽支持补充内容。两组件支持 m-class / custom-style，子项另有 m-class-icon / m-class-text。父配置变化会更新已挂载子项，新子项关联时立即同步。

### 组件行为说明

CSS Grid 等分布局，relations 自动同步配置给 GridItem。
