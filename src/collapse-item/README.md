# CollapseItem 折叠项

内容持续挂载。展开、收起时分别实测内容与当前容器高度，再过渡至目标高度；展开结束恢复 auto，后续内容变化不被固定高度裁切。初次分组同步不播放动画，快速反转与卸载会取消旧测量和定时任务。箭头尺寸为 34rpx。

## 引入

```json
{
  "usingComponents": {
    "m-collapse-item": "maple-weapp/collapse-item/index"
  }
}
```

## 代码演示

### 基础用法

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

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-header` | 头部 / 标签 / 标题区域 |
| `m-class-body` | 正文区域 |

### CSS Variables

继承通用语义颜色 token。


### 使用说明

支持`m-class-header` 与 `m-class-body`，作用于标题点击区与展开正文区。按压采用一级透明填充，箭头使用柔和旋转，正文采用容器底色和次级文字色。

搭配 Collapse 使用的折叠项，name 在组内须唯一。
