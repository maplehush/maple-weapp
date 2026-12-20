import { controlledBehavior } from "../common/behaviors/controlled";
import { SuperComponent } from "../common/super-component";

interface TabbarChild {
  data: { value: string; name?: string | null };
  setActive: (active: boolean) => void;
}

SuperComponent({
  externalClasses: ["m-class-active"],
  behaviors: [controlledBehavior],

  relations: {
    "../tabbar-item/index": {
      type: "descendant",
      linked() {
        this.syncChildren();
      },
      unlinked() {
        this.syncChildren();
      },
    },
  },

  properties: {
    value: {
      type: null,
      value: null,
    },
    defaultValue: {
      type: String,
      value: "",
    },
    fixed: {
      type: Boolean,
      value: true,
    },
    bordered: {
      type: Boolean,
      value: true,
    },
    glass: {
      type: Boolean,
      value: true,
    },
    safeAreaInsetBottom: {
      type: Boolean,
      value: true,
    },
  },

  observers: {
    _innerValue() {
      this.syncChildren();
    },
  },

  methods: {
    syncChildren() {
      const children = (this.getRelationNodes("../tabbar-item/index") ||
        []) as unknown as TabbarChild[];
      const activeVal = this.data._innerValue;
      children.forEach((child) => {
        if (typeof child.setActive === "function") {
          child.setActive((child.data.name ?? child.data.value) === activeVal);
        }
      });
    },

    onChildTap(value: string, index?: number) {
      const children = (this.getRelationNodes("../tabbar-item/index") ||
        []) as unknown as TabbarChild[];
      const resolvedIndex =
        index ??
        children.findIndex(
          (child) => (child.data.name ?? child.data.value) === value,
        );
      if (value === this.data._innerValue) {
        this.$emit("reclick", { value, index: resolvedIndex });
        return;
      }
      this._triggerChange(value, { index: resolvedIndex });
    },
  },
});
