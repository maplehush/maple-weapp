# Swiper 轮播图

## 阶段 C 升级

fraction 分页使用半透明毛玻璃与等宽数字；dots-bar 激活条平滑展开至 28rpx。新增 `m-class-active`，作用于激活指示点。保留轮播列表、分页类型、自动播放和点击事件。

用于首页 Banner、图集卡片等横向轮播展示，内置 3 套现代指示器与露边缩放模式。

## 引入

```json
{
  "usingComponents": {
    "m-swiper": "maple-weapp/swiper/index"
  }
}
```

## 使用

```xml
<m-swiper list="{{banners}}" indicator="dots-bar" height="340rpx" />
<m-swiper list="{{banners}}" indicator="fraction" previous-margin="48rpx" next-margin="48rpx" />
```

## 属性（Props）

| 属性            | 类型                       | 默认值       | 说明                                              |
| --------------- | -------------------------- | ------------ | ------------------------------------------------- |
| list            | `(string \| SwiperItem)[]` | `[]`         | 图片地址或 `{ url, title }` 数组                  |
| current         | `Number`                   | `0`          | 当前所在滑块索引                                  |
| autoplay        | `Boolean`                  | `true`       | 是否自动切换                                      |
| interval        | `Number`                   | `4000`       | 自动切换时间间隔（ms）                            |
| circular        | `Boolean`                  | `true`       | 是否采用衔接滑动                                  |
| height          | `String \| Number`         | `'340rpx'`   | 轮播高度                                          |
| radius          | `String \| Number`         | `'24rpx'`    | 轮播卡片圆角                                      |
| indicator       | `String`                   | `'dots-bar'` | 指示器：`dots` / `dots-bar` / `fraction` / `none` |
| previous-margin | `String`                   | `'0rpx'`     | 前边距（设置后自动启用露边缩放效果）              |
| next-margin     | `String`                   | `'0rpx'`     | 后边距（非零时同样启用露边缩放）                  |

## 事件（Events）

| 事件名      | 参数                                  | 说明                   |
| ----------- | ------------------------------------- | ---------------------- |
| bind:change | `{ current: number, source: string }` | 滑块切换时触发         |
| bind:click  | `{ index: number, item: SwiperItem }` | 点击某张轮播卡片时触发 |

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-active` | 激活项 / 可操作节点 |

## CSS Variables

| 变量名                        | 默认值                            | 说明         |
| ----------------------------- | --------------------------------- | ------------ |
| `--m-swiper-dot-active-color` | `var(--m-primary-color, #2563eb)` | 指示器激活色 |
