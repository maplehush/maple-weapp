import { SuperComponent } from "../common/super-component";

interface StepParentState {
  index: number;
  total: number;
  current: number;
  layout: string;
  theme: string;
  currentStatus: string;
  readonly: boolean;
}

SuperComponent({
  externalClasses: ["m-class-title", "m-class-content"],

  relations: {
    "../steps/index": {
      type: "ancestor",
    },
  },

  properties: {
    title: { type: String, value: "" },
    content: { type: String, value: "" },
    icon: { type: String, value: "" },
    /** 单独覆盖当前步骤状态（不传时由父级 current 自动计算） */
    status: { type: String, value: "" },
  },

  data: {
    index: 0,
    isLast: false,
    layout: "horizontal",
    theme: "default",
    computedStatus: "wait",
    readonly: true,
  },

  observers: {
    status() {
      const [parent] = this.getRelationNodes("../steps/index");
      parent?.updateChildren();
    },
  },
  methods: {
    updateFromParent(state: StepParentState) {
      let computedStatus = this.data.status as string;
      if (!computedStatus) {
        if (state.index < state.current) {
          computedStatus = "finish";
        } else if (state.index === state.current) {
          computedStatus = state.currentStatus || "process";
        } else {
          computedStatus = "wait";
        }
      }

      this.setData({
        index: state.index,
        isLast: state.index === state.total - 1,
        layout: state.layout,
        theme: state.theme,
        computedStatus,
        readonly: state.readonly,
      });
    },

    onTap() {
      if (this.data.readonly) return;
      const [parent] = this.getRelationNodes("../steps/index");
      parent?.onItemTap(this.data.index);
    },
  },
});
