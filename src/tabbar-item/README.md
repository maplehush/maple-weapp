# TabbarItem 底栏项

支持`m-class-active`，仅作用于选中项根节点。保持父子联动与禁用行为，文字和图标颜色平滑过渡。

## 引入

```json
{
  "usingComponents": {
    "m-tabbar-item": "maple-weapp/tabbar-item/index",
    "m-tabbar": "maple-weapp/tabbar/index"
  }
}
```

## 代码演示

### 基础用法

```xml
<m-tabbar default-value="home">
  <m-tabbar-item
    value="home"
    icon="layout-grid"
    label="首页"
  />
</m-tabbar>
```

## API

### 属性（Props）

| 属性         | 类型      | 默认值  | 说明           |
| ------------ | --------- | ------- | -------------- |
| value        | `String`  | `''`    | —              |
| icon         | `String`  | `''`    | 图标名称       |
| label        | `String`  | `''`    | 显示文字       |
| disabled     | `Boolean` | `false` | 是否禁用       |
| custom-style | `String`  | `''`    | 根节点内联样式 |

### 事件（Events）

无自定义事件。

### 插槽与外部样式类

- 插槽：`默认插槽`

外部样式类见 External Classes 表。

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-active` | 激活项 / 可操作节点 |

### CSS Variables

无单独列出的组件变量。

### 标签项别名与徽标

TabbarItem 新增 name（默认 null），非 null 时优先于原 value；旧 value 接口继续可用。dot 默认为 false，badge 默认为空字符串，可设数字或 99+ 等文案。禁用项不会触发切换。Tabbar 的 value / default-value 与 change 事件保持不变。独立展台包含基础、徽标、自定义主色及禁用四组嵌入式演示。


### 使用说明

配合 Tabbar 使用，父组件以 value 区分各个选项并派发 change。
