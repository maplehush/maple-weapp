import { SuperComponent } from "../common/super-component";

export type UploadFileStatus = "uploading" | "done" | "failed";

export interface UploadFileItem {
  url: string;
  name?: string;
  size?: number;
  status?: UploadFileStatus;
  message?: string;
}

const MAX_PICK_COUNT = 20;
const activePickers = new WeakMap<object, object>();

function remainingSlots(maxCount: number, fileCount: number): number {
  return Number.isFinite(maxCount)
    ? Math.max(0, Math.floor(maxCount) - fileCount)
    : 0;
}

SuperComponent({
  externalClasses: ["m-class-content"],
  properties: {
    fileList: { type: Array, optionalTypes: [null], value: null },
    maxSelectCount: { type: Number, value: 0 },
    multiple: { type: Boolean, value: true },
    sizeType: { type: Array, value: ["original", "compressed"] },
    sourceType: { type: Array, value: ["album", "camera"] },
    deletableWhenUploading: { type: Boolean, value: false },
    retryable: { type: Boolean, value: true },
    files: {
      type: Array,
      value: [] as UploadFileItem[],
    },
    maxCount: {
      type: Number,
      value: 9,
    },
    /** 单文件最大字节数，0 表示不限制（如 5 * 1024 * 1024 为 5MB） */
    maxSize: {
      type: Number,
      value: 0,
    },
    columns: {
      type: Number,
      value: 4,
    },
    deletable: {
      type: Boolean,
      value: true,
    },
    preview: {
      type: Boolean,
      value: true,
    },
    disabled: {
      type: Boolean,
      value: false,
    },
    addText: {
      type: String,
      value: "上传图片",
    },
  },

  data: { gridColumns: 4, resolvedFiles: [] as UploadFileItem[] },

  observers: {
    "files, fileList"() {
      this.setData({ resolvedFiles: this._files() });
    },
    columns(columns: number) {
      this.setData({
        gridColumns: Number.isFinite(columns)
          ? Math.max(1, Math.floor(columns))
          : 4,
      });
    },
  },

  lifetimes: {
    detached() {
      activePickers.delete(this);
    },
  },

  methods: {
    onMaskTap() {},
    _files(): UploadFileItem[] {
      return (this.data.fileList ?? this.data.files) as UploadFileItem[];
    },
    _selectionCount(): number {
      const remain = remainingSlots(this.data.maxCount, this._files().length);
      const limit = this.data.maxSelectCount;
      return Math.min(
        remain,
        this.data.multiple ? MAX_PICK_COUNT : 1,
        Number.isFinite(limit) && limit > 0
          ? Math.floor(limit)
          : MAX_PICK_COUNT,
      );
    },
    onChoose() {
      if (
        this.data.disabled ||
        activePickers.has(this) ||
        typeof wx.chooseMedia !== "function"
      )
        return;
      const count = this._selectionCount();
      if (count === 0) return;

      const request = {};
      activePickers.set(this, request);
      wx.chooseMedia({
        count,
        mediaType: ["image"],
        sourceType: this.data.sourceType as Array<"album" | "camera">,
        sizeType: this.data.sizeType as Array<"original" | "compressed">,
        success: ({ tempFiles }) => {
          if (activePickers.get(this) !== request || this.data.disabled) return;

          const files = this._files();
          const { maxSize } = this.data;
          const remain = Math.min(count, this._selectionCount());
          const selectedUrls = new Set(
            files.map((file: UploadFileItem) => file.url),
          );
          const valid: UploadFileItem[] = [];
          const oversized: UploadFileItem[] = [];

          for (const { tempFilePath, size } of tempFiles) {
            if (!tempFilePath || selectedUrls.has(tempFilePath)) continue;
            selectedUrls.add(tempFilePath);
            const item: UploadFileItem = {
              url: tempFilePath,
              size,
              status: "done",
            };
            if (maxSize > 0 && size > maxSize) oversized.push(item);
            else if (valid.length < remain) valid.push(item);
          }

          if (oversized.length)
            this.$emit("oversize", { files: oversized, maxSize });
          if (valid.length) this.$emit("add", { files: valid });
        },
        fail: ({ errMsg }) => {
          if (
            activePickers.get(this) === request &&
            !errMsg.endsWith("cancel")
          ) {
            this.$emit("error", { errMsg });
          }
        },
        complete: () => {
          if (activePickers.get(this) === request) activePickers.delete(this);
        },
      });
    },

    onPreview(e: WechatMiniprogram.BaseEvent) {
      const { preview } = this.data;
      const files = this._files();
      const current = files[Number(e.currentTarget.dataset.index)]?.url;
      if (!preview || !current) return;
      wx.previewImage({
        urls: files.map((file: UploadFileItem) => file.url).filter(Boolean),
        current,
        fail: () => {},
      });
    },

    onRetry(e: WechatMiniprogram.BaseEvent) {
      if (this.data.disabled || !this.data.retryable) return;
      const index = Number(e.currentTarget.dataset.index);
      const file = Number.isInteger(index) ? this._files()[index] : undefined;
      if (file?.status === "failed") this.$emit("retry", { file, index });
    },
    onRemove(e: WechatMiniprogram.BaseEvent) {
      if (this.data.disabled || !this.data.deletable) return;
      const index = Number(e.currentTarget.dataset.index);
      const file = Number.isInteger(index) ? this._files()[index] : undefined;
      if (
        !file ||
        (file.status === "uploading" && !this.data.deletableWhenUploading)
      )
        return;
      this.$emit("remove", { index, file });
      this.$emit("delete", { index, file });
    },
  },
});
