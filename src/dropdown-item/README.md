# DropdownItem 下拉菜单项

配合 m-dropdown-menu 使用，完整示例参见 DropdownMenu。value 为受控值，options 为 `{ label, value, disabled? }[]`；title 可覆盖选中项标题，disabled 禁用整项。change 返回 `{ value, option }`。默认插槽用于自定义筛选内容；调用父菜单 close() 确认或取消。

## 引入

```json
{
  "usingComponents": {
    "m-dropdown-item": "maple-weapp/dropdown-item/index"
  }
}
```

## 代码演示

### 基础用法

```xml
<m-dropdown-item />
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| title | String | `""` | 取值与行为见使用说明 |
| value | 任意类型 | `""` | 取值与行为见使用说明 |
| options | Array | `[]` | 取值与行为见使用说明 |
| disabled | Boolean | `false` | 取值与行为见使用说明 |
