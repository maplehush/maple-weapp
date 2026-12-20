# Grid 宫格

CSS Grid 等分布局，relations 自动同步配置给 GridItem。

```json
{ "usingComponents": { "m-grid": "maple-weapp/grid/index", "m-grid-item": "maple-weapp/grid-item/index" } }
```
```xml
<m-grid column="3" gutter="16" square="{{true}}"><m-grid-item icon="house" text="首页"/><m-grid-item icon="compass" text="发现" dot="{{true}}"/><m-grid-item icon="message-circle" text="消息" badge="8"/></m-grid>
```

| Grid 属性 | 默认值 | 说明 |
| --- | --- | --- |
| column | 4 | 整数列数，限制为 1–24 |
| gutter | 0 | 非负间距 rpx |
| border | true | 显示边框；有间距时为独立卡片边框 |
| square | false | 正方形单元格 |
| direction | vertical | vertical / horizontal |
| clickable | true | 控制按压反馈，不拦截 click 事件 |

| GridItem 属性 | 默认值 | 说明 |
| --- | --- | --- |
| text / description | 空字符串 | 标题 / 描述 |
| icon / icon-color | 空字符串 | 图标与颜色 |
| icon-size | 48rpx | 图标尺寸 |
| badge | 空字符串 | 徽标文本 |
| dot | false | 红点优先于 badge |

GridItem 的 click detail 为 `{ text }`。Grid 默认插槽放子项；GridItem 默认插槽支持补充内容。两组件支持 m-class / custom-style，子项另有 m-class-icon / m-class-text。父配置变化会更新已挂载子项，新子项关联时立即同步。
