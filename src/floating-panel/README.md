# FloatingPanel 浮动吸附面板

停靠在页面底部的可拖拽半屏面板，内置 WXS 阻尼拖拽与多档高度吸附，支持内容区独立滚动。

## 引入

```json
{
  "usingComponents": {
    "m-floating-panel": "maple-weapp/floating-panel/index"
  }
}
```

## 代码演示

### 基础三档吸附

H5 手机预览为适应画布使用 80 / 220 / 360px；原生用法使用 120 / 360 / 580px，下面示例可直接用于小程序。

通过 `anchors` 配置吸附高度档位（单位 `px`），拖动顶部把手即可在各档位间平滑吸附。

```xml
<m-floating-panel
  id="panel"
  anchors="{{[120, 360, 580]}}"
  bind:height-change="onHeightChange"
>
  <view class="panel-list">
    <view
      wx:for="{{items}}"
      wx:key="id"
      class="panel-item"
    >
      {{item.title}}
    </view>
  </view>
</m-floating-panel>
```

### 允许内容区拖动

设置 `content-draggable="{{true}}"` 后，用户不仅可以通过顶部把手，也可以直接在内容区域上下拖拽面板。

```xml
<m-floating-panel
  anchors="{{[120, 360, 580]}}"
  content-draggable="{{true}}"
>
  <view class="panel-content">拖动内容区域即可展开或收起面板</view>
</m-floating-panel>
```


示例内容数据与高度回调：

```ts
Page({
  data: {
    items: Array.from({ length: 20 }, (_, id) => ({
      id,
      title: `内容列表 ${id + 1}`,
    })),
    panelHeight: 120,
  },
  onHeightChange(
    e: WechatMiniprogram.CustomEvent<{ height: number }>,
  ) {
    this.setData({ panelHeight: e.detail.height });
  },
});
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| anchors | `Number[]` | `[100, 360, 600]` | 吸附档位高度数组（单位 `px`，自动排序去重，最小 `48px`） |
| height | `Number` | `0` | 当前高度（`0` 默认取最低档） |
| content-draggable | `Boolean` | `false` | 是否允许拖动内容区带动面板 |
| show-header | `Boolean` | `true` | 是否显示顶部拖拽把手栏 |
| z-index | `Number` | `100` | 面板层级 |
| safe-area-inset-bottom | `Boolean` | `true` | 是否开启底部安全区适配 |

### 事件（Events）

| 事件名 | 说明 | 回调参数 |
| :--- | :--- | :--- |
| bind:height-change | 松手吸附或命令式设置高度后触发 | `{ height }` |

### 方法（Methods）

| 方法名 | 说明 | 参数 |
| :--- | :--- | :--- |
| setHeight | 设置指定高度（限制在最小、最大档位范围内，支持中间高度） | `height: number` |

默认插槽为内容，header 插槽追加自定义头部。外部类为 m-class、m-class-header、m-class-content；支持 custom-style。最高档时内容正常滚动；开启内容拖动后，未到最高档向上展开，列表顶部向下收起。复杂轮播或地图场景建议保持 content-draggable=false。

慢速释放吸附最近档位，快速释放根据速度预测档位；取消手势恢复原高度。原生 WXS 流畅度需真机验证，H5 使用 Pointer Events 模拟。
