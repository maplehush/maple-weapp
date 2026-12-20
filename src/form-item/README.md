# FormItem 表单项

放在 Form 内，通过 name 对应 model 和 rules 中的字段。label 设置标题，required 显示必填标记，规则中的 required 也会自动显示标记。help 在校验错误为空时展示。validate-status 可指定外观状态。

支持 m-class、m-class-header、m-class-body 外部样式类，以及默认控件插槽。内部错误提示位于控件下方。

## 独立震动设置

shake-on-error 默认为 null，继承 Form。显式传入 true 或 false 时优先于 Form 的全局开关。
