# Picker 选择器

基于原生 `picker-view` 滚轮与底部弹层的选择器，支持单列选择、多列联动与禁用项过滤。

## 引入

```json
{
  "usingComponents": {
    "m-picker": "maple-weapp/picker/index",
    "m-cell": "maple-weapp/cell/index"
  }
}
```

## 代码演示

### 单列选择

传入一维选项数组即可快速构建单列选择器。

```xml
<m-cell
  title="选择城市"
  value="{{cityLabel}}"
  is-link="{{true}}"
  bind:click="onOpenCity"
/>

<m-picker
  visible="{{cityVisible}}"
  title="选择城市"
  columns="{{cityColumns}}"
  value="{{cityValue}}"
  bind:confirm="onCityConfirm"
  bind:visible-change="onCityVisibleChange"
/>
```

### 省市多列联动

传入二维数组并在 `bind:pick` 回调中动态更新下游列数据。

```xml
<m-cell
  title="所在地区"
  value="{{regionLabel}}"
  is-link="{{true}}"
  bind:click="onOpenRegion"
/>

<m-picker
  visible="{{regionVisible}}"
  title="选择省市"
  columns="{{regionColumns}}"
  value="{{regionValue}}"
  bind:pick="onRegionPick"
  bind:confirm="onRegionConfirm"
  bind:visible-change="onRegionVisibleChange"
/>
```


两种场景共用以下页面逻辑，取消后不会覆盖上次确认的值：

```ts
const provinces = [
  { label: "浙江", value: "zj" },
  { label: "江苏", value: "js" },
];
const cities: Record<string, { label: string; value: string }[]> = {
  zj: [
    { label: "杭州", value: "hz" },
    { label: "宁波", value: "nb" },
  ],
  js: [
    { label: "南京", value: "nj" },
    { label: "苏州", value: "sz" },
  ],
};
type ConfirmDetail = { value: string[]; items: { label: string }[] };
Page({
  data: {
    cityVisible: false,
    cityLabel: "杭州",
    cityValue: ["hz"],
    cityColumns: [
      { label: "杭州", value: "hz" },
      { label: "上海", value: "sh" },
      { label: "不可选", value: "off", disabled: true },
    ],
    regionVisible: false,
    regionLabel: "浙江 / 杭州",
    regionValue: ["zj", "hz"],
    regionColumns: [provinces, cities.zj],
  },
  onOpenCity() {
    this.setData({ cityVisible: true });
  },
  onCityConfirm(e: WechatMiniprogram.CustomEvent<ConfirmDetail>) {
    this.setData({
      cityValue: e.detail.value,
      cityLabel: e.detail.items[0].label,
    });
  },
  onCityVisibleChange(
    e: WechatMiniprogram.CustomEvent<{ visible: boolean }>,
  ) {
    this.setData({ cityVisible: e.detail.visible });
  },
  onOpenRegion() {
    this.setData({
      regionColumns: [provinces, cities[this.data.regionValue[0]]],
      regionVisible: true,
    });
  },
  onRegionPick(
    e: WechatMiniprogram.CustomEvent<{
      column: number;
      value: string[];
    }>,
  ) {
    if (e.detail.column === 0 && cities[e.detail.value[0]]) {
      this.setData({ "regionColumns[1]": cities[e.detail.value[0]] });
    }
  },
  onRegionConfirm(e: WechatMiniprogram.CustomEvent<ConfirmDetail>) {
    this.setData({
      regionValue: e.detail.value,
      regionLabel: e.detail.items
        .map((item) => item.label)
        .join(" / "),
    });
  },
  onRegionVisibleChange(
    e: WechatMiniprogram.CustomEvent<{ visible: boolean }>,
  ) {
    this.setData({ regionVisible: e.detail.visible });
  },
});
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| visible | `Boolean` | `false` | 是否显示选择器（受控，需监听 `visible-change`） |
| columns | `Array` | `[]` | 单列 `MPickerOption[]` 或多列二维数组 |
| value | `Array` | `[]` | 当前已确认的选中值数组 |
| title | `String` | `请选择` | 顶部栏标题 |
| cancel-text | `String` | `取消` | 左侧取消按钮文案 |
| confirm-text | `String` | `确定` | 右侧确认按钮文案 |

> **选项结构**：`MPickerOption` 为 `{ label: string, value: string | number, disabled?: boolean }`。禁用项无法被确认；滚动过程仅修改草稿，取消后自动恢复为上次确认值。

### 事件（Events）

| 事件名 | 说明 | 回调参数 |
| :--- | :--- | :--- |
| bind:pick | 滚轮列选项变化时触发 | `{ column, value, label, items, indexes }` |
| bind:confirm | 点击确认按钮时触发 | `{ value, label, items, indexes }` |
| bind:change | 确认后同步派发 | `{ value, label, items, indexes }` |
| bind:cancel | 取消或遮罩关闭 | `{}` |
| bind:visible-change | 显隐状态变化时触发 | `{ visible }` |

`column` 是发生变化的列索引；`value` 是各列的选中值数组。确认、取消、遮罩关闭均需宿主响应 `visible-change` 更新 visible；取消只丢弃草稿，不改变已确认值。外部类为 m-class、m-class-header、m-class-confirm、m-class-cancel。弹层跟随 ConfigProvider，也可用 theme / theme-vars 覆写。原生滚轮行高 44px，支持 --m-picker-bg、--m-picker-highlight-bg。
