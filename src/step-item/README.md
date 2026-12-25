# StepItem 步骤项

完整 API 与示例见 [父组件](../steps/README.md)。

## 引入

```json
{
  "usingComponents": {
    "m-step-item": "maple-weapp/step-item/index"
  }
}
```

## 代码演示

### 基础用法

```xml
<m-step-item />
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| title | String | `""` | 取值与行为见使用说明 |
| content | String | `""` | 取值与行为见使用说明 |
| icon | String | `""` | 取值与行为见使用说明 |
| status | String | `""` | 单独覆盖当前步骤状态（不传时由父级 current 自动计算） |
