# Upload 上传

## 阶段 B · 虚线添加槽与模糊遮罩

添加槽使用一级透明填充，按压时切换主题浅底与主色边框；进度遮罩使用半透明背景和 4rpx 模糊。新增 `m-class-content` 作用于文件项及添加槽。预览、删除、选择文件事件保持兼容。

用于图片选择、预览、删除与上传状态展示，封装微信原生 `wx.chooseMedia`，不绑定任何后端接口。

## 引入

```json
{
  "usingComponents": {
    "m-upload": "maple-weapp/upload/index"
  }
}
```

## 使用

```xml
<m-upload
  files="{{fileList}}"
  max-count="{{6}}"
  bind:add="onUploadAdd"
  bind:remove="onUploadRemove"
/>
```

## 属性（Props）

| 属性      | 类型               | 默认值       | 说明                                         |
| --------- | ------------------ | ------------ | -------------------------------------------- |
| files     | `UploadFileItem[]` | `[]`         | 已选文件列表（`url` / `status` / `message`） |
| max-count | `Number`           | `9`          | 最大上传数量                                 |
| max-size  | `Number`           | `0`          | 单文件最大字节数，`0` 为不限制               |
| columns   | `Number`           | `4`          | 每行展示列数                                 |
| deletable | `Boolean`          | `true`       | 是否允许删除                                 |
| preview   | `Boolean`          | `true`       | 点击图片是否全屏预览                         |
| disabled  | `Boolean`          | `false`      | 是否禁用                                     |
| add-text  | `String`           | `'上传图片'` | 上传格底部提示文案                           |

## 事件（Events）

组件不修改传入的 `files`。宿主在 `add` 和 `remove` 回调中更新列表，并在实际上传时维护文件状态。每次最多选择 20 张。

| 事件名        | 参数                          | 说明                       |
| ------------- | ----------------------------- | -------------------------- |
| bind:add      | `{ files: UploadFileItem[] }` | 选图成功后触发             |
| bind:remove   | `{ index: number, file }`     | 点击右上角删除时触发       |
| bind:error    | `{ errMsg: string }`          | 选图失败（主动取消除外）   |
| bind:oversize | `{ files: UploadFileItem[] }` | 文件超出 `max-size` 时触发 |

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-content` | 主体内容 |

## CSS Variables

| 变量名              | 默认值                                 | 说明         |
| ------------------- | -------------------------------------- | ------------ |
| `--m-upload-gap`    | `16rpx`                                | 网格间距     |
| `--m-upload-radius` | `var(--m-radius-default, 18rpx)`       | 卡片圆角     |
| `--m-upload-bg`     | `var(--m-bg-subtle)` | 上传格背景色 |
