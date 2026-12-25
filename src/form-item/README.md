# FormItem 表单项

放在 Form 内，通过 name 对应 model 和 rules 中的字段。label 设置标题，required 显示必填标记，规则中的 required 也会自动显示标记。help 在校验错误为空时展示。validate-status 可指定外观状态。

## 引入

```json
{
  "usingComponents": {
    "m-form-item": "maple-weapp/form-item/index"
  }
}
```

## 代码演示

### 基础用法

```xml
<m-form-item />
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| rules | Array | `[]` | 取值与行为见使用说明 |
| label-width | 任意类型 | `""` | 取值与行为见使用说明 |
| extra | String | `""` | 取值与行为见使用说明 |
| shake-on-error | 任意类型 | `null` | 取值与行为见使用说明 |
| name | String | `""` | 取值与行为见使用说明 |
| label | String | `""` | 取值与行为见使用说明 |
| required | Boolean | `false` | 取值与行为见使用说明 |
| help | String | `""` | 取值与行为见使用说明 |
| validate-status | String | `""` | 取值与行为见使用说明 |

### 独立震动设置

shake-on-error 默认为 null，继承 Form。显式传入 true 或 false 时优先于 Form 的全局开关。


### 使用说明

支持 m-class、m-class-header、m-class-body 外部样式类，以及默认控件插槽。内部错误提示位于控件下方。
