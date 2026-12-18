# Collapse 折叠面板

## 阶段 C 升级

边框折叠卡采用全局容器与边框变量；内部标题按压使用一级透明填充，箭头平滑旋转。保留原有分组与手风琴逻辑。

折叠面板容器，支持受控、多开及手风琴模式。

## 引入

```json
{ "usingComponents": { "m-collapse": "maple-weapp/collapse/index" } }
```

## 代码演示

```xml
<m-collapse default-value="{{['1']}}">
  <m-collapse-item name="1" title="标题">内容</m-collapse-item>
</m-collapse>
```

## API

### Props

| 属性          | 类型    | 默认值  | 说明                                                    |
| ------------- | ------- | ------- | ------------------------------------------------------- |
| value         | 任意值  | `null`  | 受控值：多开为 string[]，手风琴为 string；null 为非受控 |
| default-value | 任意值  | `[]`    | 非受控初始值                                            |
| accordion     | Boolean | `false` | 仅展开一项，值使用字符串                                |
| custom-style  | String  | `""`    | 根节点内联样式                                          |

### Events

`change`：`{ value: string[] | string }`。受控时等待外部回传。

### Slots

默认插槽：内容。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |

## CSS Variables

- `--m-collapse-bg`：见 index.scss 中的语义 token 回退值。
