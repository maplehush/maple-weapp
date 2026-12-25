# Overlay 遮罩层

用于强调特定前景内容并阻止背景交互的半透明遮罩层，支持自定义背景透明度与层级。

## 引入

```json
{
  "usingComponents": {
    "m-overlay": "maple-weapp/overlay/index",
    "m-button": "maple-weapp/button/index"
  }
}
```

## 代码演示

### 基础遮罩层

通过 `visible` 控制显隐，点击遮罩触发 `bind:click`。

```xml
<m-button
  color="primary"
  bind:click="onOpen"
>
  显示遮罩层
</m-button>

<m-overlay
  visible="{{visible}}"
  bind:click="onClose"
/>
```

```ts
Page({
  data: { visible: false },
  onOpen() {
    this.setData({ visible: true });
  },
  onClose() {
    this.setData({ visible: false });
  },
});
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| visible | Boolean | `false` | 受控显示；关闭由宿主回传 |
| z-index | Number | `1000` | 层级 |
| duration | Number | `240` | 进出场时间 ms，支持 0；无效值回退 240 |
| blur | Boolean | `false` | 背景模糊 |
| background-color | String | `""` | 覆盖遮罩背景 |
| lock-scroll | Boolean | `true` | 拦截触摸滚动 |
| use-portal | Boolean | `true` | false 时在原位置渲染 |


### 使用说明

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| theme / theme-vars | 任意类型 | 跟随 ConfigProvider | 显式主题覆盖 |
click 在可见时点击遮罩（含冒泡的插槽点击）触发。插槽内容通过 catchtap 阻止冒泡。默认插槽居中。m-class 与 custom-style 定制遮罩。动画复用 m-transition，快速开关和退出后重开保留正确生命周期。


动效采用挂载初态后延迟 32ms 激活，退场保留视图，监听主动画节点的 transitionend 后清理；缺失事件时以动画时长 + 120ms 兜底。快速重开会作废旧回调，卸载会清理定时器，退场期间禁用点击。

### 组件行为说明

独立遮罩，支持毛玻璃、居中内容、主题跟随和退出动画。
