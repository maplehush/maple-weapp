# NoticeBar 通告栏

用于循环滚动展示重要公告或活动提示，支持主题色与右侧关闭按钮。

## 引入

```json
{
  "usingComponents": {
    "m-notice-bar": "maple-weapp/notice-bar/index"
  }
}
```

## 代码演示

### 滚动通告与可关闭

通过默认插槽配合页面样式展示滚动内容，`closable` 显示关闭按钮。

```xml
<m-notice-bar theme="primary">
  <view class="notice-window">
    <view class="notice-marquee">
      maple-weapp v2.1.0 正式发布，现已包含 68 套组件（80
      个原生组件）。
    </view>
  </view>
</m-notice-bar>
<m-notice-bar
  theme="warning"
  content="系统将于今晚 23:00 进行例行维护，请提前保存数据。"
  closable="{{true}}"
/>
```

滚动由页面样式实现，组件本身没有 `marquee` 属性。将以下样式放入当前页面的 WXSS：

```css
.notice-window {
  overflow: hidden;
  width: 100%;
}
.notice-marquee {
  display: inline-block;
  white-space: nowrap;
  animation: notice-scroll 14s linear infinite;
}
@keyframes notice-scroll {
  0%,
  15% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-100%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .notice-marquee {
    animation: none;
  }
}
```

## API

### 属性（Props）

| 属性         | 类型      | 默认值      | 说明                                              |
| ------------ | --------- | ----------- | ------------------------------------------------- |
| theme | `String` | `'info'` | info / warning / danger / success；兼容 primary / error / default |
| content      | `String`  | `''`        | 通告文案                                          |
| prefix-icon  | `String`  | `'info'`    | 前置图标名                                        |
| closable     | `Boolean` | `false`     | 是否显示关闭按钮                                  |
| is-link      | `Boolean` | `false`     | 是否显示右侧箭头                                  |
| custom-style | `String`  | `''`        | 根节点内联样式                                    |

### 事件（Events）

| 事件名     | 参数 | 说明               |
| ---------- | ---- | ------------------ |
| bind:click | `-`  | 点击通告栏时触发   |
| bind:close | `-`  | 点击关闭按钮时触发 |

### 插槽与外部样式类

- 插槽：`默认插槽`

外部样式类见 External Classes 表。

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-content` | 主体内容 |
| `m-class-icon` | 图标区域 |

### CSS Variables

无单独列出的组件变量。


### 使用说明

用于顶部或模块内的系统公告提示，支持四套色阶、前置图标、可关闭或跳转箭头。

### 组件行为说明

支持info / danger / success 主题，与 warning 一起使用语义浅底和细描边，默认 info。保留 primary（等价 info）、error（等价 danger）和 default。支持m-class-content / m-class-icon；关闭、点击与链接逻辑保持兼容。
