# Col 栅格列

与 m-row 配合使用，完整 Props 与示例见 [Layout 布局](../row/README.md)。

## 引入

```json
{
  "usingComponents": {
    "m-col": "maple-weapp/col/index"
  }
}
```

## 代码演示

### 基础用法

```xml
<m-col />
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| span | Number | `0` | 栅格占位格数（1 ~ 24） |
| offset | Number | `0` | 左侧间隔格数（0 ~ 23） |
