# Checkbox 复选框

用于在一组可选项中进行多项选择，支持独立勾选或搭配 `<m-checkbox-group>` 使用。

## 引入

```json
{
  "usingComponents": {
    "m-checkbox": "maple-weapp/checkbox/index",
    "m-checkbox-group": "maple-weapp/checkbox-group/index"
  }
}
```

## 代码演示

### 基础用法

单独使用 `<m-checkbox>` 实现协议勾选等二选一场景。

```xml
<m-checkbox
  value="{{agree}}"
  bind:change="onAgreeChange"
>
  我已阅读并同意用户协议
</m-checkbox>
```

### 复选框组

配合 `<m-checkbox-group>` 管理多选数组状态。

```xml
<m-checkbox-group
  value="{{selected}}"
  bind:change="onGroupChange"
>
  <m-checkbox
    name="native"
    label="纯原生零依赖"
  />
  <m-checkbox
    name="token"
    label="三级 CSS Token"
  />
  <m-checkbox
    name="icon"
    label="Lucide 按需子集图标"
  />
  <m-checkbox
    name="mode"
    label="受控 / 非受控双模式"
  />
</m-checkbox-group>
```

### 自定义形状

通过 `shape="round"` 切换为圆形复选框。

```xml
<m-checkbox
  value="{{true}}"
  shape="round"
  label="圆形复选框"
/>
```

### 禁用状态

通过 `disabled` 禁止勾选或取消操作。

```xml
<m-checkbox
  value="{{true}}"
  disabled="{{true}}"
  label="禁用已选"
/>
<m-checkbox
  value="{{false}}"
  disabled="{{true}}"
  label="禁用未选"
/>
```


页面中维护受控状态；基础用法初始未勾选，分组初始选中前两项：

```ts
Page({
  data: { agree: false, selected: ["native", "token"] },
  onAgreeChange(
    e: WechatMiniprogram.CustomEvent<{ value: boolean }>,
  ) {
    this.setData({ agree: e.detail.value });
  },
  onGroupChange(
    e: WechatMiniprogram.CustomEvent<{ value: string[] }>,
  ) {
    this.setData({ selected: e.detail.value });
  },
});
```

## API

### Checkbox 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| value | `Boolean \| null` | `null` | 是否选中；传值为受控，不传时使用 default-value |
| default-value | `Boolean` | `false` | 非受控初始勾选状态 |
| name | `String` | `''` | 在复选框组中的唯一标识 |
| label | `String` | `''` | 选项文本（也可使用默认插槽） |
| shape | `String` | `square` | 选框形状：`square` / `round` |
| disabled | `Boolean` | `false` | 是否禁用 |

### CheckboxGroup 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| value | `Array \| null` | `null` | 受控选中的 name 集合 |
| default-value | `Array` | `[]` | 非受控初始选中集合 |
| disabled | `Boolean` | `false` | 是否禁用整组复选框 |

### 事件（Events）

| 事件名 | 说明 | 回调参数 |
| :--- | :--- | :--- |
| bind:change | 选中状态变化时触发 | `{ value }` |

### 插槽与外部样式类

- 插槽：`默认插槽`

外部样式类见 External Classes 表。

### External Classes

| 类名              | 说明     |
| :---------------- | :------- |
| `m-class`         | 根节点   |
| `m-class-icon`    | 图标区域 |
| `m-class-content` | 主体内容 |

### CSS Variables

| 变量名                       | 默认值                   | 说明   |
| ---------------------------- | ------------------------ | ------ |
| `--m-checkbox-checked-color` | `var(--m-primary-color)` | 选中色 |

### 勾选与禁用样式

对勾采用 单路径 SVG Mask与弹性缩放，选中盒默认 38rpx，可用 --m-checkbox-size 覆盖。禁用盒、边框和文案统一消费 --m-disabled-bg、--m-disabled-border、--m-disabled-text。
