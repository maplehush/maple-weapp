# Upload 图片上传

提供多图网格预览、上传进度、删除与数量上限控制的图片上传组件。

## 引入

```json
{
  "usingComponents": {
    "m-upload": "maple-weapp/upload/index"
  }
}
```

## 代码演示

### 基础多图上传

通过 `files` 绑定已选文件列表，`max-count` 控制最大上传张数。

```xml
<m-upload
  files="{{fileList}}"
  max-count="{{4}}"
  columns="{{3}}"
  bind:add="onAdd"
  bind:remove="onRemove"
/>
```

H5 使用本地图片模拟选择与进度；原生示例的图片 URL 请替换为业务资源，`onAdd` 中接入实际上传接口。

```ts
import type { UploadFileItem } from 'maple-weapp/upload/index';
Page({
  data:{fileList:[{url:'/images/stroll-fab.png',status:'done'},{url:'/images/share-cover.png',status:'done'}] as UploadFileItem[]},
  onAdd(e:WechatMiniprogram.CustomEvent<{files:UploadFileItem[]}>) { this.setData({fileList:[...this.data.fileList,...e.detail.files.map(file=>({...file,status:'done' as const}))].slice(0,4)}); },
  onRemove(e:WechatMiniprogram.CustomEvent<{index:number}>) { this.setData({fileList:this.data.fileList.filter((_,index)=>index!==e.detail.index)}); },
});
```

## API

### 属性（Props）

| 属性      | 类型               | 默认值       | 说明                                         |
| --------- | ------------------ | ------------ | -------------------------------------------- |
| files     | `UploadFileItem[]` | `[]`         | 已选文件列表（`url` / `status` / `message`） |
| file-list | `UploadFileItem[] / null` | `null` | files 别名；传入数组时优先，空数组也优先 |
| max-select-count | Number | 0 | 单次选择上限；0 不单独限制 |
| multiple | Boolean | true | false 时每次最多选择一张 |
| size-type | String[] | original, compressed | 原生图片尺寸类型 |
| source-type | String[] | album, camera | 原生媒体来源 |
| deletable-when-uploading | Boolean | false | 是否允许删除上传中的文件 |
| retryable | Boolean | true | 失败态遮罩点击是否发出 retry |
| max-count | `Number`           | `9`          | 最大上传数量                                 |
| max-size  | `Number`           | `0`          | 单文件最大字节数，`0` 为不限制               |
| columns   | `Number`           | `4`          | 每行展示列数                                 |
| deletable | `Boolean`          | `true`       | 是否允许删除                                 |
| preview   | `Boolean`          | `true`       | 点击图片是否全屏预览                         |
| disabled  | `Boolean`          | `false`      | 是否禁用                                     |
| add-text  | `String`           | `'上传图片'` | 上传格底部提示文案                           |

### 事件（Events）

组件不修改传入的 `files`。宿主在 `add` 和 `remove` 回调中更新列表，并在实际上传时维护文件状态。每次最多选择 20 张，同时受剩余总数、multiple 和 max-select-count 约束。选择器开启期间会拦截重复调起，返回时重新检查剩余配额与 disabled。

| 事件名        | 参数                          | 说明                       |
| ------------- | ----------------------------- | -------------------------- |
| bind:add      | `{ files: UploadFileItem[] }` | 选图成功后触发             |
| bind:remove   | `{ index: number, file }`     | 点击右上角删除时触发       |
| bind:error    | `{ errMsg: string }`          | 选图失败（主动取消除外）   |
| bind:oversize | `{ files: UploadFileItem[], maxSize: number }` | 文件超出 `max-size` 时触发 |

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-content` | 主体内容 |

### CSS Variables

| 变量名              | 默认值                                 | 说明         |
| ------------------- | -------------------------------------- | ------------ |
| `--m-upload-gap`    | `16rpx`                                | 网格间距     |
| `--m-upload-radius` | `var(--m-radius-default, 18rpx)`       | 卡片圆角     |
| `--m-upload-bg`     | `var(--m-bg-subtle)` | 上传格背景色 |


### 使用说明

用于图片选择、预览、删除与上传状态展示，封装微信原生 `wx.chooseMedia`，不绑定任何后端接口。

### 组件行为说明

添加槽使用一级透明填充，按压时切换主题浅底与主色边框；进度遮罩使用半透明背景和 4rpx 模糊。支持`m-class-content` 作用于文件项及添加槽。预览、删除、选择文件事件保持兼容。
