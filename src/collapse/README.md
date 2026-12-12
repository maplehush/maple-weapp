# Collapse 折叠面板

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

### CSS Variables

- `--m-collapse-bg`：见 index.scss 中的语义 token 回退值。
