import { SuperComponent } from "../common/super-component";

SuperComponent({
  relations: {
    "../step-item/index": {
      type: "descendant",
      linked() {
        this.updateChildren();
      },
      unlinked() {
        this.updateChildren();
      },
    },
  },

  properties: {
    /** 当前步骤索引（从 0 开始） */
    current: { type: Number, value: 0 },
    /** 方向：horizontal | vertical */
    layout: { type: String, value: "horizontal" },
    /** 风格：default（数字/图标）| dot（简约圆点） */
    theme: { type: String, value: "default" },
    /** 当前步骤状态：process | finish | error | wait */
    currentStatus: { type: String, value: "process" },
    /** 是否只读（false 时允许点击步骤派发 change 事件） */
    readonly: { type: Boolean, value: true },
  },

  observers: {
    "current, layout, theme, currentStatus, readonly"() {
      this.updateChildren();
    },
  },

  methods: {
    updateChildren() {
      const items = this.getRelationNodes("../step-item/index");
      const total = items.length;
      const { current, layout, theme, currentStatus, readonly } = this.data;

      items.forEach((child, index) => {
        child.updateFromParent({
          index,
          total,
          current,
          layout,
          theme,
          currentStatus,
          readonly,
        });
      });
    },

    onItemTap(index: number) {
      if (
        this.data.readonly ||
        !Number.isInteger(index) ||
        index < 0 ||
        index >= this.getRelationNodes("../step-item/index").length ||
        index === this.data.current
      )
        return;
      this.$emit("change", { current: index });
    },
  },
});
