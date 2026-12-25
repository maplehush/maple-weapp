# AvatarGroup 头像组

通过 relations 统一后代 Avatar 的尺寸和形状，并设置重叠白环。子头像移出分组后恢复自身 size 和 shape。

## 引入

```json
{
  "usingComponents": {
    "m-avatar-group": "maple-weapp/avatar-group/index"
  }
}
```

## 代码演示

### 基础用法

```xml
<m-avatar-group />
```

## API

### 属性（Props）

| 属性            | 类型            | 默认值   | 说明                       |
| --------------- | --------------- | -------- | -------------------------- |
| max             | Number          | 0        | 显示数量上限，0 为全部显示 |
| size            | String / Number | medium   | 尺寸预设或自定义尺寸       |
| shape           | String          | circle   | circle / round             |
| cascading       | String          | right-up | left-up / right-up         |
| collapse-avatar | String          | 空字符串 | 覆写溢出文字               |
| custom-style    | String          | 空字符串 | 根节点样式                 |

### 事件（Events）

| 事件       | detail    | 说明         |
| ---------- | --------- | ------------ |
| more-click | { count } | 点击溢出头像 |

### 方法（Methods）

由属性与子节点关系驱动，无需调用实例方法。

### External Classes

| 类名    | 说明         |
| ------- | ------------ |
| m-class | 头像组根节点 |

默认插槽接收 Avatar 子组件。


### 使用说明

max 为正整数时限制显示数量，0 表示全部显示。size 支持 small / medium / large 和自定义尺寸，shape 支持 circle / round，cascading 支持 left-up / right-up。超出数量显示 +N，可用 collapse-avatar 覆写文案，点击触发 more-click，事件 detail 为 { count }。

使用 --m-avatar-group-offset 调整叠放距离，默认 -16rpx。
