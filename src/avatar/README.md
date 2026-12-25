# Avatar 头像

用于展示用户头像、文字首字母或默认图标，配合 `<m-avatar-group>` 支持多人重叠头像组。

## 引入

```json
{
  "usingComponents": {
    "m-avatar": "maple-weapp/avatar/index",
    "m-avatar-group": "maple-weapp/avatar-group/index"
  }
}
```

## 代码演示

### 图片、文字与形状

支持图片地址 `src`、文字头像及 `circle` / `round` 形状切换。

```xml
<m-avatar
  src="/assets/demo/avatar-1.jpg"
  size="88rpx"
/>
<m-avatar
  src="/assets/demo/avatar-2.jpg"
  shape="round"
  size="88rpx"
/>
<m-avatar
  size="88rpx"
  alt="M"
/>
```

### 头像组（AvatarGroup）

通过 `max` 限制最大展示数量，超出部分自动折叠为 `+N`。

```xml
<m-avatar-group
  max="{{3}}"
  size="72rpx"
>
  <m-avatar src="/assets/demo/avatar-1.jpg" />
  <m-avatar src="/assets/demo/avatar-2.jpg" />
  <m-avatar alt="A" />
  <m-avatar alt="B" />
  <m-avatar alt="C" />
</m-avatar-group>
```

## API

### 属性（Props）

| 属性         | 类型               | 默认值       | 说明                                      |
| ------------ | ------------------ | ------------ | ----------------------------------------- |
| stacked      | `Boolean`          | `false`      | 是否启用叠放头像的容器色边环              |
| src          | `String`           | `''`         | 头像图片地址                              |
| alt          | `String`           | `''`         | 无图或裂图时展示的文字                    |
| icon         | `String`           | `'sparkles'` | 无图且无 alt 时的兜底图标                 |
| size         | `String \| Number` | `'medium'`   | `small` / `medium` / `large` 或自定义尺寸 |
| shape        | `String`           | `'circle'`   | 形状：`circle` / `round`                  |
| custom-style | `String`           | `''`         | 根节点内联样式                            |

### 事件（Events）

| 事件名     | 参数     | 说明               |
| ---------- | -------- | ------------------ |
| bind:click | `-`      | 点击头像时触发     |
| bind:error | `detail` | 图片加载失败时触发 |

### 插槽与外部样式类

- 无插槽。

外部样式类见 External Classes 表。

### External Classes

| 类名      | 说明   |
| :-------- | :----- |
| `m-class` | 根节点 |

### CSS Variables

| 变量名          | 默认值                         | 说明           |
| --------------- | ------------------------------ | -------------- |
| `--m-avatar-bg` | `var(--m-primary-color-light)` | 默认兜底背景色 |


### 使用说明

展示用户或对象头像，支持圆形/圆角矩形、三档尺寸与图片加载失败自动回退文字/图标。


### AvatarGroup 头像组

通过 relations 统一后代 Avatar 的尺寸和形状，并设置重叠白环。子头像移出分组后恢复自身 size 和 shape。

max 为正整数时限制显示数量，0 表示全部显示。size 支持 small / medium / large 和自定义尺寸，shape 支持 circle / round，cascading 支持 left-up / right-up。超出数量显示 +N，可用 collapse-avatar 覆写文案，点击触发 more-click，事件 detail 为 { count }。

使用 --m-avatar-group-offset 调整叠放距离，默认 -16rpx。

#### Props

| 属性            | 类型            | 默认值   | 说明                       |
| --------------- | --------------- | -------- | -------------------------- |
| max             | Number          | 0        | 显示数量上限，0 为全部显示 |
| size            | String / Number | medium   | 尺寸预设或自定义尺寸       |
| shape           | String          | circle   | circle / round             |
| cascading       | String          | right-up | left-up / right-up         |
| collapse-avatar | String          | 空字符串 | 覆写溢出文字               |
| custom-style    | String          | 空字符串 | 根节点样式                 |

#### Events

| 事件       | detail    | 说明         |
| ---------- | --------- | ------------ |
| more-click | { count } | 点击溢出头像 |

#### Methods

由属性与子节点关系驱动，无需调用实例方法。

#### External Classes

| 类名    | 说明         |
| ------- | ------------ |
| m-class | 头像组根节点 |

默认插槽接收 Avatar 子组件。


#### AvatarGroup 引入与示例

```json
{
  "usingComponents": {
    "m-avatar-group": "maple-weapp/avatar-group/index",
    "m-avatar": "maple-weapp/avatar/index"
  }
}
```

```xml
<m-avatar-group
  max="{{3}}"
  size="large"
  cascading="right-up"
  bind:more-click="onMore"
>
  <m-avatar alt="A" />
  <m-avatar alt="B" />
  <m-avatar alt="C" />
  <m-avatar alt="D" />
</m-avatar-group>
```

#### AvatarGroup CSS Variables

| 变量名 | 默认值 | 说明 |
| --- | --- | --- |
| `--m-avatar-group-offset` | `-16rpx` | 头像重叠距离 |
| `--m-avatar-radius` | `24%` | 圆角头像形状 |
| `--m-bg-container` | 主题容器色 | 头像边环背景 |
| `--m-primary-color-light` | 主题浅色 | 溢出头像底色 |
| `--m-primary-color` | 主题色 | 溢出头像文字色 |

### 组件行为说明

无图占位使用二级透明填充与次级文字色。支持`stacked`（Boolean，默认 false），叠放时启用 3rpx 容器色边环；配合 custom-style 的负外边距实现头像组，保留原尺寸与加载失败兜底。
