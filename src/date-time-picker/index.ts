import { selectorThemeBehavior } from "../common/behaviors/selector-theme";
import { SuperComponent } from "../common/super-component";
import { buildDateState, type DateParts } from "../common/utils/date-picker";
export type { MDateTimeMode } from "../common/utils/date-picker";
const closing = new WeakSet<object>();
SuperComponent({
  behaviors: [selectorThemeBehavior],
  properties: {
    visible: { type: Boolean, value: false },
    title: { type: String, value: "选择时间" },
    cancelText: { type: String, value: "取消" },
    confirmText: { type: String, value: "确定" },
    mode: { type: String, value: "date" },
    value: { type: null, value: "" },
    start: { type: null, value: "" },
    end: { type: null, value: "" },
    startYear: { type: Number, value: new Date().getFullYear() - 10 },
    endYear: { type: Number, value: new Date().getFullYear() + 10 },
  },
  data: {
    columns: [] as Array<Array<{ label: string; value: number }>>,
    renderColumns: [] as Array<{
      key: number;
      options: Array<{ label: string; value: number }>;
    }>,
    selectedIndexes: [] as number[],
    parts: [2026, 1, 1, 0, 0] as DateParts,
    fields: [] as number[],
    formatted: "",
  },
  observers: {
    visible(visible: boolean) {
      if (visible) {
        closing.delete(this);
        this._initFromValue();
      }
    },
    "value, mode, startYear, endYear, start, end"() {
      if (this.data.visible && !closing.has(this)) this._initFromValue();
    },
  },
  methods: {
    _initFromValue() {
      this.applyDate();
    },
    applyDate(parts?: DateParts) {
      const state = buildDateState(this.data, parts);
      this.setData({
        columns: state.columns,
        renderColumns: state.columns.map((options, key) => ({ key, options })),
        selectedIndexes: state.selectedIndexes,
        parts: state.parts,
        fields: state.fields,
        formatted: state.value,
      });
    },
    _formatOutput() {
      return this.data.formatted;
    },
    onPickerChange(e: WechatMiniprogram.CustomEvent<{ value: number[] }>) {
      if (!this.data.visible || closing.has(this)) return;
      const parts = [...this.data.parts] as DateParts;
      this.data.fields.forEach((field, i) => {
        const col = this.data.columns[i];
        const index = Math.max(
          0,
          Math.min(col.length - 1, Math.floor(e.detail.value[i] || 0)),
        );
        parts[field] = col[index]?.value ?? parts[field];
      });
      this.applyDate(parts);
      this.$emit("pick", { value: this.data.formatted });
    },
    onCancel() {
      if (!this.data.visible || closing.has(this)) return;
      closing.add(this);
      this.$emit("cancel");
      this.$emit("visible-change", { visible: false });
    },
    onConfirm() {
      if (!this.data.visible || closing.has(this)) return;
      closing.add(this);
      const result = { value: this.data.formatted };
      this.$emit("confirm", result);
      this.$emit("change", result);
      this.$emit("visible-change", { visible: false });
    },
    onPopupVisibleChange(
      e: WechatMiniprogram.CustomEvent<{ visible: boolean }>,
    ) {
      if (!e.detail.visible) this.onCancel();
    },
  },
});
