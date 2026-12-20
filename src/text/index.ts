import { SuperComponent } from "../common/super-component";
import { addUnit } from "../common/utils/validator";
import { textDisplay } from "../common/utils/text";
export type {
  MTextType,
  MTextMode,
  MTextDecoration,
} from "../common/utils/text";
const live = new WeakSet<object>();
SuperComponent({
  externalClasses: ["m-class-icon"],
  properties: {
    text: { type: null, value: "" },
    type: { type: String, value: "default" },
    mode: { type: String, value: "text" },
    size: { type: null, value: "" },
    color: { type: String, value: "" },
    bold: { type: Boolean, value: false },
    align: { type: String, value: "left" },
    lines: { type: Number, value: 0 },
    decoration: { type: String, value: "none" },
    tabularNums: { type: Boolean, value: false },
    encrypt: { type: Boolean, value: false },
    format: { type: String, value: "YYYY-MM-DD" },
    currency: { type: String, value: "¥" },
    decimals: { type: Number, value: 2 },
    splitDecimal: { type: Boolean, value: false },
    call: { type: Boolean, value: false },
    copyable: { type: Boolean, value: false },
    copyText: { type: String, value: "" },
    selectable: { type: Boolean, value: false },
    prefixIcon: { type: String, value: "" },
    suffixIcon: { type: String, value: "" },
    iconSize: { type: null, value: "28rpx" },
  },
  data: {
    ...textDisplay("", "text", false, "YYYY-MM-DD", "¥", 2),
    computedSize: "",
    computedIconSize: "28rpx",
    resolvedLines: 0,
  },
  observers: {
    "text, mode, encrypt, format, currency, decimals, size, iconSize, lines"() {
      this._syncDisplay();
    },
  },
  lifetimes: {
    attached() {
      live.add(this);
      this._syncDisplay();
    },
    detached() {
      live.delete(this);
    },
  },
  methods: {
    _syncDisplay() {
      this.setData({
        ...textDisplay(
          this.data.text,
          this.data.mode,
          this.data.encrypt,
          this.data.format,
          this.data.currency,
          this.data.decimals,
        ),
        computedSize: addUnit(this.data.size),
        computedIconSize: addUnit(this.data.iconSize) || "28rpx",
        resolvedLines: Number.isFinite(this.data.lines)
          ? Math.max(0, Math.floor(this.data.lines))
          : 0,
      });
    },
    onTap() {
      if (!live.has(this)) return;
      this.$emit("click", { text: this.data.displayText });
      if (!live.has(this)) return;
      const raw = String(this.data.text ?? "").trim();
      if (this.data.mode === "phone" && this.data.call && raw) {
        wx.makePhoneCall({ phoneNumber: raw, fail: () => {} });
        return;
      }
      if (this.data.copyable) {
        const content = this.data.copyText || this.data.displayText || raw;
        if (content)
          wx.setClipboardData({
            data: content,
            success: () => {
              if (live.has(this)) this.$emit("copy", { text: content });
            },
            fail: () => {},
          });
      }
    },
  },
});
