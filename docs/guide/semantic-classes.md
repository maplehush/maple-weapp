# 语义化外部样式类

全库只使用以下八个标准类名。优先通过三级 CSS Token 换肤，再使用类名调整布局和复合区域。各组件可用类名以其 External Classes 表为准。SuperComponent 注入 m-class，组件保持 isolated 隔离。

| 类名 | 节点 |
| --- | --- |
| m-class | 根节点 |
| m-class-icon | 图标区域 |
| m-class-content | 主体内容 |
| m-class-header | 头部、标题或标签区域 |
| m-class-body | 正文区域 |
| m-class-footer | 底部操作区 |
| m-class-overlay | 背景遮罩 |
| m-class-active | 选中项或可操作节点 |

Button 与 Tag 直接使用 color 和 variant，没有其他颜色属性或变体映射。Switch 只使用 value / default-value 和共享受控 Behavior。

PageSheet 保留原生 page-container，原生遮罩使用 overlay-style 定制，overlay 类为预留位。Textarea 当前没有内置图标，icon 类为预留位。TabbarItem 独立隔离，选中项的 active 类应直接传给 TabbarItem。Stepper 的 active 类用于可操作的加减按钮。
