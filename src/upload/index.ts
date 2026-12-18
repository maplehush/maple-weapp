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
  externalClasses: ['m-class-content'],
  properties: {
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

  data: { gridColumns: 4 },

  observers: {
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
    onChoose() {
      if (
        this.data.disabled ||
        activePickers.has(this) ||
        typeof wx.chooseMedia !== "function"
      )
        return;
      const count = Math.min(
        remainingSlots(this.data.maxCount, this.data.files.length),
        MAX_PICK_COUNT,
      );
      if (count === 0) return;

      const request = {};
      activePickers.set(this, request);
      wx.chooseMedia({
        count,
        mediaType: ["image"],
        sourceType: ["album", "camera"],
        success: ({ tempFiles }) => {
          if (activePickers.get(this) !== request || this.data.disabled) return;

          const { files, maxCount, maxSize } = this.data;
          const remain = remainingSlots(maxCount, files.length);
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

          if (oversized.length) this.$emit("oversize", { files: oversized });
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
      const { preview, files } = this.data;
      const current = files[Number(e.currentTarget.dataset.index)]?.url;
      if (!preview || !current) return;
      wx.previewImage({
        urls: files.map((file: UploadFileItem) => file.url).filter(Boolean),
        current,
        fail: () => {},
      });
    },

    onRemove(e: WechatMiniprogram.BaseEvent) {
      if (this.data.disabled || !this.data.deletable) return;
      const index = Number(e.currentTarget.dataset.index);
      const file = this.data.files[index];
      if (file) this.$emit("remove", { index, file });
    },
  },
});
