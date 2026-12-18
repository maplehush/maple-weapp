# Icon 图标

基于 Lucide 按需裁剪子集字体，同时支持图片路径、单色 SVG mask 变色与外部字体扩展。

## 引入

```json
{
  "usingComponents": {
    "m-icon": "maple-weapp/icon/index"
  }
}
```

## 使用

```xml
<m-icon name="sparkles" size="36rpx" color="var(--m-primary-color)" />
<m-icon name="{{svgDataUri}}" mask="{{true}}" size="36rpx" color="var(--m-primary-color)" />
```

## 属性（Props）

| 属性         | 类型               | 默认值     | 说明                                      |
| ------------ | ------------------ | ---------- | ----------------------------------------- |
| name         | `String`           | `''`       | 内置图标名、图片路径或 SVG Data URI       |
| size         | `String \| Number` | `'32rpx'`  | 图标尺寸                                  |
| color        | `String`           | `''`       | 图标颜色（默认继承父级 `color`）          |
| spin         | `Boolean`          | `false`    | 是否开启持续旋转动画                      |
| prefix       | `String`           | `'m-icon'` | 外部自定义字体类名前缀                    |
| mask         | `Boolean`          | `false`    | 图片/SVG 路径模式下开启 CSS mask 随色渲染 |
| custom-style | `String`           | `''`       | 根节点内联样式                            |

## 事件（Events）

| 事件名   | 参数 | 说明           |
| -------- | ---- | -------------- |
| bind:tap | `-`  | 点击图标时触发 |

## 插槽与外部样式类

- 无插槽。

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |

## CSS Variables

无单独列出的组件变量。
