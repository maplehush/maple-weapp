import { selectorThemeBehavior } from "../common/behaviors/selector-theme";
import { SuperComponent } from "../common/super-component";
import { normalizeColumns, type MPickerOption } from "../common/utils/picker";
export type { MPickerOption } from "../common/utils/picker";
const closing = new WeakSet<object>();
SuperComponent({
  behaviors: [selectorThemeBehavior],
  externalClasses: ["m-class-header", "m-class-confirm", "m-class-cancel"],
  properties: {
    visible: { type: Boolean, value: false },
    title: { type: String, value: "请选择" },
    cancelText: { type: String, value: "取消" },
    confirmText: { type: String, value: "确定" },
    columns: { type: Array, value: [] },
    value: { type: Array, value: [] as Array<string | number> },
  },
  data: {
    normalizedColumns: [] as MPickerOption[][],
    renderColumns: [] as Array<{ key: number; options: MPickerOption[] }>,
    selectedIndexes: [] as number[],
    canConfirm: false,
  },
  observers: {
    visible(visible: boolean) {
      if (visible) {
        closing.delete(this);
        this.syncColumns(this.data.value);
      }
    },
    value(value: Array<string | number>) {
      this.syncColumns(value);
    },
    columns() {
      const draft = this._getResult(this.data.selectedIndexes).value;
      this.syncColumns(
        this.data.visible && draft.length ? draft : this.data.value,
      );
    },
  },
  methods: {
    syncColumns(values: Array<string | number>) {
      const normalizedColumns = normalizeColumns(this.data.columns);
      const selectedIndexes = normalizedColumns.map((col, i) => {
        const found = col.findIndex(
          (item) => item.value === values?.[i] && !item.disabled,
        );
        return found >= 0
          ? found
          : Math.max(
              0,
              col.findIndex((item) => !item.disabled),
            );
      });
      this.setData({
        normalizedColumns,
        renderColumns: normalizedColumns.map((options, key) => ({
          key,
          options,
        })),
        selectedIndexes,
        canConfirm:
          normalizedColumns.length > 0 &&
          normalizedColumns.every((col) => col.some((item) => !item.disabled)),
      });
    },
    _getResult(indexes: number[]) {
      const items: MPickerOption[] = [];
      const safeIndexes = this.data.normalizedColumns.map((col, i) => {
        const candidate = Number.isFinite(indexes[i])
          ? Math.max(0, Math.min(col.length - 1, Math.floor(indexes[i])))
          : 0;
        const index = col[candidate]?.disabled
          ? col.findIndex((item) => !item.disabled)
          : candidate;
        if (col[index] && !col[index].disabled) items.push(col[index]);
        return Math.max(0, index);
      });
      return {
        value: items.map((item) => item.value),
        label: items.map((item) => item.label),
        items,
        indexes: safeIndexes,
      };
    },
    onPickerChange(e: WechatMiniprogram.CustomEvent<{ value: number[] }>) {
      if (!this.data.visible || closing.has(this)) return;
      const result = this._getResult(e.detail.value || []);
      const column = result.indexes.findIndex(
        (index, i) => index !== this.data.selectedIndexes[i],
      );
      this.setData({ selectedIndexes: result.indexes });
      if (column >= 0) this.$emit("pick", { ...result, column });
    },
    onCancel() {
      if (!this.data.visible || closing.has(this)) return;
      closing.add(this);
      this.$emit("cancel");
      this.$emit("visible-change", { visible: false });
    },
    onConfirm() {
      if (!this.data.visible || closing.has(this) || !this.data.canConfirm)
        return;
      closing.add(this);
      const result = this._getResult(this.data.selectedIndexes);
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
