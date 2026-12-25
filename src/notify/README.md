# Notify 消息通知

在页面顶部展示的通栏消息提醒条，常用于系统通知、操作结果反馈与状态提示。

## 引入

```json
{
  "usingComponents": {
    "m-notify": "maple-weapp/notify/index",
    "m-cell-group": "maple-weapp/cell-group/index",
    "m-cell": "maple-weapp/cell/index"
  }
}
```

## 代码演示

### 不同语义类型

支持 `primary`、`success`、`warning`、`danger` 四种顶部通知样式。

```xml
<m-notify
  visible="{{visible}}"
  type="{{type}}"
  bind:close="onClose"
  message="{{message}}"
/>

<m-cell-group inset="{{true}}">
  <m-cell
    title="主要通知"
    is-link="{{true}}"
    bind:click="onShowPrimary"
  />
  <m-cell
    title="成功通知"
    is-link="{{true}}"
    bind:click="onShowSuccess"
  />
  <m-cell
    title="警告通知"
    is-link="{{true}}"
    bind:click="onShowWarning"
  />
  <m-cell
    title="危险通知"
    is-link="{{true}}"
    bind:click="onShowDanger"
  />
</m-cell-group>
```

```ts
Page({
  data: { visible: false, type: 'primary', message: '' },
  show(type: string) {
    const labels: Record<string, string> = {
      primary: '主要通知',
      success: '成功通知',
      warning: '警告通知',
      danger: '危险通知',
    };
    this.setData({ visible: false, type, message: labels[type] });
    wx.nextTick(() => this.setData({ visible: true }));
  },
  onShowPrimary() {
    this.show('primary');
  },
  onShowSuccess() {
    this.show('success');
  },
  onShowWarning() {
    this.show('warning');
  },
  onShowDanger() {
    this.show('danger');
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
| visible | Boolean | `false` | 取值与行为见使用说明 |
| message | String | `""` | 取值与行为见使用说明 |
| type | String | `"primary"` | 取值与行为见使用说明 |
| duration | Number | `2500` | 取值与行为见使用说明 |
| top | Number | `-1` | 自定义距顶部偏移（px，默认自动避让导航栏总高度） |
| closable | Boolean | `false` | 取值与行为见使用说明 |


### 使用说明

属性：visible=false、message=''、type='primary'、duration=2500（毫秒，0 常驻）、top=-1（自动导航高度，非负数为 px）、closable=false。
事件：click、close（退出动画完成）。声明式 close 后宿主应同步 visible=false，再次打开时置 true。
命令方法：show / primary / success / warning / danger 接受字符串或 MNotifyOptions，clear 接受 context / selector。默认查找当前页面 #m-notify，找不到时使用系统 toast。
Portal 跟随全局主题；重复显示取消旧计时器，卸载后停止回调。通知不阻断页面操作。


动效采用挂载初态后延迟 32ms 激活，退场保留视图，监听主动画节点的 transitionend 后清理；缺失事件时以动画时长 + 120ms 兜底。快速重开会作废旧回调，卸载会清理定时器，退场期间禁用点击。

### 组件行为说明

顶部语义通知，自动避让状态栏与导航栏。支持 primary、success、warning、danger。
