# 动效系统

统一动效变量定义于 src/styles/motion.scss，并由页面主题及 Portal 主题自动注入。Transition 的组件说明见[过渡动画](/components/transition)。

| 时长 | 值 |
| --- | --- |
| fast | 150ms |
| mid | 240ms |
| slow | 320ms |

Popup、Dialog 分别调度遮罩淡入淡出与面板滑入 / 弹性缩放，等待退场完成再卸载；CollapseItem 使用实测高度过渡，展开后恢复 auto。

动画完成依赖 transitionend，并有定时兜底。快速反转及卸载会取消旧任务，嵌套子节点的过渡事件不会提前完成父容器动画。

原生组件内可调用 animateShake / animatePulse 工具，通过微信 animate API 实现校验抖动与徽标跳动，无 setData 逐帧开销。
