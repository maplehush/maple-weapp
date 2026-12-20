# Notify 消息通知

顶部语义通知，自动避让状态栏与导航栏。支持 primary、success、warning、danger。

```xml
<m-notify id="m-notify" />
<m-notify visible="{{visible}}" message="保存成功" type="success" bind:close="onClose" />
```

```ts
import { Notify } from "maple-weapp";
Notify.success({ message: "保存成功", context: this, closable: true });
Notify.clear({ context: this });
```

属性：visible=false、message=''、type='primary'、duration=2500（毫秒，0 常驻）、top=-1（自动导航高度，非负数为 px）、closable=false。
事件：click、close（退出动画完成）。声明式 close 后宿主应同步 visible=false，再次打开时置 true。
命令方法：show / primary / success / warning / danger 接受字符串或 MNotifyOptions，clear 接受 context / selector。默认查找当前页面 #m-notify，找不到时使用系统 toast。
Portal 跟随全局主题；重复显示取消旧计时器，卸载后停止回调。通知不阻断页面操作。


动效采用挂载初态后延迟 32ms 激活，退场保留视图，监听主动画节点的 transitionend 后清理；缺失事件时以动画时长 + 120ms 兜底。快速重开会作废旧回调，卸载会清理定时器，退场期间禁用点击。
