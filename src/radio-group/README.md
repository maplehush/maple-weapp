# RadioGroup 单选框组

通过子项的 name 统一管理互斥选项。

## 引入

```json
{
  "usingComponents": {
    "m-radio-group": "maple-weapp/radio-group/index",
    "m-radio": "maple-weapp/radio/index"
  }
}
```

## 代码演示

### 基础用法

```xml
<m-radio-group
  value="{{mode}}"
  bind:change="onChange"
>
  <m-radio
    name="light"
    label="浅色"
  />
  <m-radio
    name="dark"
    label="深色"
  />
</m-radio-group>
```

### 布局与按钮组

| 属性         | 类型   | 默认值   | 说明                                 |
| ------------ | ------ | -------- | ------------------------------------ |
| direction    | String | vertical | vertical / horizontal                |
| option-type  | String | default  | default / button                     |
| button-style | String | outline  | outline / solid                      |
| size         | String | medium   | small / medium / large，作用于按钮组 |
| icon         | String | dot      | dot / check                          |
| shape        | String | circle   | circle / square                      |

```xml
<m-radio-group
  option-type="button"
  button-style="solid"
  default-value="a"
>
  <m-radio
    name="a"
    label="选项 A"
  />
  <m-radio
    name="b"
    label="选项 B"
  />
</m-radio-group>
```

配置通过 relations 同步至后代 Radio。value 受控时等待父级回传选中值，禁用组选项不能触发变更。按钮组采用横向布局，首尾圆角与共享边框依据组内实际顺序计算。

## API

### 属性（Props）

| 属性          | 类型             | 默认值  | 说明           |
| ------------- | ---------------- | ------- | -------------- |
| value         | `String \| null` | `null`  | 选中的子项名称 |
| default-value | `String`         | `''`    | 选中的子项名称 |
| disabled      | `Boolean`        | `false` | 是否禁用       |
| custom-style  | `String`         | `''`    | 根节点内联样式 |

### 事件（Events）

| 事件名      | 参数                | 说明           |
| ----------- | ------------------- | -------------- |
| bind:change | `{ value: string }` | 选择变化时触发 |

### 插槽与外部样式类

- 插槽：`默认插槽`

外部样式类见 External Classes 表。

### External Classes

| 类名      | 说明   |
| :-------- | :----- |
| `m-class` | 根节点 |

### CSS Variables

无单独列出的组件变量。
