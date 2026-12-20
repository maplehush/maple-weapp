# Radio 单选框

## 阶段 B · 选中回弹与语义类

未选中态采用容器底色与 2rpx 描边；选中态采用主色圆框、反白内点、主色微投影与回弹。新增 `m-class-icon` 作用于圆框、`m-class-content` 作用于标签；分组及禁用逻辑保持兼容。

配合 `<m-radio-group>` 使用的互斥单选控件，支持受控/非受控与禁用态。

## 引入

```json
{
  "usingComponents": {
    "m-radio": "maple-weapp/radio/index",
    "m-radio-group": "maple-weapp/radio-group/index"
  }
}
```

## 使用

```xml
<m-radio-group value="{{mode}}" bind:change="onModeChange">
  <m-radio name="light" label="浅色模式" />
  <m-radio name="dark" label="暗夜模式" />
</m-radio-group>
```

## 属性（Props）

| 属性         | 类型      | 默认值  | 说明                              |
| ------------ | --------- | ------- | --------------------------------- |
| name         | `String`  | `''`    | 在 `<m-radio-group>` 中的唯一标识 |
| label        | `String`  | `''`    | 选项文案                          |
| disabled     | `Boolean` | `false` | 是否禁用                          |
| custom-style | `String`  | `''`    | 根节点内联样式                    |

## 事件（Events）

| 事件名               | 参数                | 说明                                  |
| -------------------- | ------------------- | ------------------------------------- |
| bind:change（Group） | `{ value: string }` | 选中项变化时由 `<m-radio-group>` 触发 |

## 插槽与外部样式类

- 插槽：`默认插槽`

外部样式类见 External Classes 表。

## External Classes

| 类名              | 说明     |
| :---------------- | :------- |
| `m-class`         | 根节点   |
| `m-class-icon`    | 图标区域 |
| `m-class-content` | 主体内容 |

## CSS Variables

| 变量名                    | 默认值                   | 说明   |
| ------------------------- | ------------------------ | ------ |
| `--m-radio-checked-color` | `var(--m-primary-color)` | 选中色 |

## 图标与形状

icon 支持 dot / check，shape 支持 circle / square。未设置时继承 RadioGroup。外盒默认 38rpx，内部圆点为 14rpx，对勾使用 单路径 SVG Mask。禁用态统一消费 disabled Token。

组件通过 group 的 option-type 支持描边或实心按钮组，尺寸与首尾位置由 relations 同步。移出组后清空组配置。
