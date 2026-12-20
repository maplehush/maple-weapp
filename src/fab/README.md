# Fab 悬浮按钮

WXS 视图层拖拽与左右贴边吸附，支持圆形图标、胶囊按钮和子操作菜单。

```xml
<m-fab icon="plus" text="新建作品" actions="{{actions}}" draggable magnetic bind:select="onSelect" bind:drag-end="onDragEnd" />
```

| 属性                 | 默认值      | 说明                                      |
| -------------------- | ----------- | ----------------------------------------- |
| icon / text          | plus / 空   | 主图标和文案，文案非空为胶囊              |
| theme                | primary     | primary / default / dark                  |
| draggable / magnetic | true / true | 拖拽、松手贴边                            |
| gap / bottom         | 16 / 96     | 左右间距、初始距底部距离，单位 px，允许 0 |
| actions              | []          | MFabAction[]，icon、text、value、disabled |
| zIndex               | 900         | 层级                                      |

事件：click（无菜单时）、expand-change（expanded）、select（action、index）、drag-end（x、y、side）。坐标为按钮左上角 CSS px。
默认插槽可自定义按钮内容，外部类 m-class / m-class-btn，支持 customStyle。
尺寸在 ready 后测量，窗口变化时重新约束位置；禁用拖动仍可点击。多指或 touchcancel 恢复拖动起点，不提交坐标；拖动后抑制关联 tap，禁用菜单项不触发 select。
拖动过程中仅 WXS setStyle，松手才通知逻辑层；不保证所有机型固定 60fps，需真机性能验收。
使用 fixed 定位，请挂在页面顶层，避免置于带 transform 的祖先中。菜单向上展开；菜单较多时应为顶部保留空间。本组件不自动避让宿主自定义 tabbar，请配置 bottom。
