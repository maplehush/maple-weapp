# CollapseItem 折叠项

搭配 Collapse 使用的折叠项，name 在组内须唯一。

## 引入

```json
{ "usingComponents": { "m-collapse-item": "maple-weapp/collapse-item/index" } }
```

## 代码演示

```xml
<m-collapse-item />
```

## API

### Props

| 属性         | 类型    | 默认值  | 说明           |
| ------------ | ------- | ------- | -------------- |
| name         | String  | `''`    | 同组内唯一名称 |
| title        | String  | `''`    | 标题           |
| value        | String  | `''`    | 右侧说明文本   |
| disabled     | Boolean | `false` | 禁用交互       |
| custom-style | String  | `""`    | 根节点内联样式 |

### Events

无，点击通过父组件触发 change。

### Slots

默认插槽：内容。

### CSS Variables

继承通用语义颜色 token。
