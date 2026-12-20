## 交互示例

<DemoCard title="加载与禁用状态" description="切换示例文件；点击手机图标定位到模拟器中的禁用与加载态。" demo-id="loading">
<template #wxml>

```html
<m-button color="primary" loading="{{loading}}" bind:click="onSubmit"
  >提交</m-button
>
<m-button disabled>禁用按钮</m-button>
```

</template>
<template #ts>

```ts
Page({
  data: {
    loading: false,
  },

  async onSubmit() {
    if (this.data.loading) return;
    this.setData({ loading: true });
    try {
      // 替换为实际的异步业务请求。
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 1000);
      });
      wx.showToast({
        title: "提交成功",
        icon: "success",
      });
    } finally {
      this.setData({ loading: false });
    }
  },
});
```

</template>
<template #json>

```json
{
  "usingComponents": {
    "m-button": "maple-weapp/button/index"
  }
}
```

</template>
</DemoCard>

<DemoCard title="按需注册" description="单文件示例自动隐藏文件切换条。">
<template #json>

```json
{
  "usingComponents": {
    "m-button": "maple-weapp/button/index"
  }
}
```

</template>
</DemoCard>

<DemoCard title="正交变体" description="颜色与形态可独立组合。" demo-id="variants">

```html
<m-button color="primary" variant="outlined">描边按钮</m-button>
<m-button color="danger" variant="text">危险文字按钮</m-button>
```

</DemoCard>
