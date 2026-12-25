# Collapse 折叠面板

用于将大段内容折叠收纳，支持多面板同时展开与手风琴互斥模式。

## 引入

```json
{
  "usingComponents": {
    "m-collapse": "maple-weapp/collapse/index",
    "m-collapse-item": "maple-weapp/collapse-item/index"
  }
}
```

## 代码演示

### 基础与手风琴模式

设置 `accordion="{{true}}"` 每次仅允许展开一个面板。

```xml
<m-collapse
  value="{{activeNames}}"
  accordion="{{true}}"
  bind:change="onChange"
>
  <m-collapse-item
    name="1"
    title="什么是 maple-weapp？"
  >
    一套纯原生、零依赖的微信小程序 UI 组件库。
  </m-collapse-item>
  <m-collapse-item
    name="2"
    title="支持深色模式吗？"
  >
    完整内置 Light / Dark 双语义变量与 theme-vars 换肤能力。
  </m-collapse-item>
</m-collapse>
```

```ts
Page({
  data: { activeNames: '' },
  onChange(e: WechatMiniprogram.CustomEvent<{ value: string }>) {
    this.setData({ activeNames: e.detail.value });
  },
});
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

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |

### CSS Variables

- `--m-collapse-bg`：见 index.scss 中的语义 token 回退值。


### 使用说明

折叠面板容器，支持受控、多开及手风琴模式。

### 组件行为说明

边框折叠卡采用全局容器与边框变量；内部标题按压使用一级透明填充，箭头平滑旋转。保留原有分组与手风琴逻辑。
