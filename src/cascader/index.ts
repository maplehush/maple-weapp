import { selectorThemeBehavior } from "../common/behaviors/selector-theme";
import { SuperComponent } from "../common/super-component";
export type MCascaderTheme = "tab" | "step";
export interface MCascaderOption {
  label?: string;
  value?: string | number;
  disabled?: boolean;
  children?: MCascaderOption[];
  leaf?: boolean;
  [key: string]: unknown;
}
const closing = new WeakSet<object>();
SuperComponent({
  behaviors: [selectorThemeBehavior],
  properties: {
    theme: { type: String, value: "tab" },
    visible: { type: Boolean, value: false },
    title: { type: String, value: "请选择" },
    placeholder: { type: String, value: "请选择" },
    options: { type: Array, value: [] as MCascaderOption[] },
    value: { type: Array, value: [] as Array<string | number> },
    keys: { type: Object, value: {} },
    lazy: { type: Boolean, value: false },
  },
  data: {
    tabs: [] as Array<{ label: string; value: unknown }>,
    activeTab: 0,
    levels: [] as {
      id: number;
      options: {
        id: number;
        label: string;
        value: unknown;
        disabled: boolean;
        selected: boolean;
      }[];
    }[],
    currentList: [] as MCascaderOption[],
    displayList: [] as Array<{
      label: string;
      value: unknown;
      id?: number;
      disabled: boolean;
    }>,
    selectedPath: [] as MCascaderOption[],
    selectedValue: null as unknown,
  },
  observers: {
    visible(visible: boolean) {
      if (visible) {
        closing.delete(this);
        this._syncFromValue();
      }
    },
    placeholder() {
      if (this.data.visible)
        this.syncPath(
          this.data.selectedPath.map((node) => node[this._getKey("value")]),
          this.data.activeTab,
        );
    },
    value() {
      if (this.data.visible) this._syncFromValue();
    },
    "options, keys"() {
      if (this.data.visible)
        this.syncPath(
          this.data.selectedPath.map((node) => node[this._getKey("value")]),
          this.data.activeTab,
        );
    },
  },
  methods: {
    _getKey(field: string): string {
      return (this.data.keys as Record<string, string>)[field] || field;
    },
    _syncFromValue() {
      this.syncPath(this.data.value);
    },
    syncPath(values: unknown[], preferred?: number) {
      const path: MCascaderOption[] = [];
      let list = this.data.options;
      for (const value of values) {
        const hit = list.find(
          (node) => node[this._getKey("value")] === value && !node.disabled,
        );
        if (!hit) break;
        path.push(hit);
        const children = hit[this._getKey("children")];
        if (!Array.isArray(children) || !children.length) break;
        list = children;
      }
      const last = path[path.length - 1];
      const children = last?.[this._getKey("children")];
      const pending =
        !last ||
        (Array.isArray(children) && children.length > 0) ||
        (this.data.lazy && last.leaf !== true);
      const tabs = path.map((node) => ({
        label: String(node[this._getKey("label")] ?? ""),
        value: node[this._getKey("value")],
      }));
      if (pending) tabs.push({ label: this.data.placeholder, value: null });
      const activeTab =
        preferred === undefined
          ? Math.max(0, tabs.length - 1)
          : Math.max(0, Math.min(tabs.length - 1, preferred));
      this.setData({
        selectedPath: path,
        tabs: tabs.map((tab, id) => ({ ...tab, id })),
        activeTab,
        levels: tabs.map((tab, id) => ({
          id,
          options: this._getListByLevel(id, path).map((node, index) => ({
            id: index,
            label: String(node[this._getKey("label")] ?? ""),
            value: node[this._getKey("value")],
            disabled: Boolean(node.disabled),
            selected:
              id < path.length &&
              path[id][this._getKey("value")] === node[this._getKey("value")],
          })),
        })),
      });
      this.showLevel(activeTab, path);
    },
    _getListByLevel(level: number, path: MCascaderOption[]): MCascaderOption[] {
      const list =
        level === 0
          ? this.data.options
          : path[level - 1]?.[this._getKey("children")];
      return Array.isArray(list) ? list : [];
    },
    showLevel(level: number, path: MCascaderOption[]) {
      const currentList = this._getListByLevel(level, path);
      this.setData({
        currentList,
        displayList: currentList.map((node) => ({
          label: String(node[this._getKey("label")] ?? ""),
          value: node[this._getKey("value")],
          disabled: Boolean(node.disabled),
        })),
        selectedValue: path[level]?.[this._getKey("value")] ?? null,
      });
    },
    onSwiperChange(e: WechatMiniprogram.SwiperChange) {
      const index = e.detail.current;
      if (
        !this.data.visible ||
        closing.has(this) ||
        e.detail.source !== "touch" ||
        !Number.isInteger(index) ||
        index < 0 ||
        index >= this.data.tabs.length
      )
        return;
      this.setData({ activeTab: index });
      this.showLevel(index, this.data.selectedPath);
    },
    onTabTap(e: WechatMiniprogram.BaseEvent) {
      const index = Number(e.currentTarget.dataset.index);
      if (
        !Number.isInteger(index) ||
        index < 0 ||
        index >= this.data.tabs.length
      )
        return;
      this.setData({ activeTab: index });
      this.showLevel(index, this.data.selectedPath);
    },
    onOptionTap(e: WechatMiniprogram.BaseEvent) {
      if (!this.data.visible || closing.has(this)) return;
      const source = e.currentTarget.dataset.tab;
      if (source !== undefined && Number(source) !== this.data.activeTab)
        return;
      const index = Number(e.currentTarget.dataset.index);
      if (!Number.isInteger(index)) return;
      const item = this.data.currentList[index];
      if (!item || item.disabled) return;
      const level = this.data.activeTab;
      const path = this.data.selectedPath.slice(0, level);
      path.push(item);
      const children = item[this._getKey("children")];
      const pending =
        (Array.isArray(children) && children.length > 0) ||
        (this.data.lazy && item.leaf !== true);
      const values = path.map((node) => node[this._getKey("value")]);
      this.setData({ selectedPath: path });
      this.syncPath(values);
      const payload = {
        value: values,
        label: path.map((node) => String(node[this._getKey("label")] ?? "")),
        selectedOptions: path,
        level,
      };
      this.$emit("pick", payload);
      if (!pending) {
        closing.add(this);
        this.$emit("change", payload);
        this.$emit("finish", payload);
        this.$emit("visible-change", { visible: false });
      }
    },
    onClose() {
      if (!this.data.visible || closing.has(this)) return;
      closing.add(this);
      this.$emit("close");
      this.$emit("visible-change", { visible: false });
    },
    onPopupVisibleChange(
      e: WechatMiniprogram.CustomEvent<{ visible: boolean }>,
    ) {
      if (!e.detail.visible) this.onClose();
    },
  },
});
