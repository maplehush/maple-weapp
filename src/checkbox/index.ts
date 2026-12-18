import { controlledBehavior } from "../common/behaviors/controlled";
import { SuperComponent } from "../common/super-component";

export type CheckboxShape = "square" | "round";

SuperComponent({
  externalClasses: ['m-class-icon', 'm-class-content'],
  behaviors: [controlledBehavior],

  relations: {
    "../checkbox-group/index": {
      type: "ancestor",
      unlinked() {
        this.setData({
          groupDisabled: false,
          _innerValue: this.data.value ?? this.data.defaultValue,
        });
      },
    },
  },

  properties: {
    /** 独立使用时受控值 */
    value: {
      type: null,
      value: null,
    },
    defaultValue: {
      type: Boolean,
      value: false,
    },
    /** 在 checkbox-group 中使用时的唯一标识 */
    name: {
      type: String,
      value: "",
    },
    label: {
      type: String,
      value: "",
    },
    shape: {
      type: String,
      value: "square" as CheckboxShape,
    },
    disabled: {
      type: Boolean,
      value: false,
    },
  },

  data: {
    groupDisabled: false,
  },

  observers: {
    "name, value"() {
      const group = this.getRelationNodes("../checkbox-group/index")?.[0];
      if (group && typeof group.syncChildren === "function")
        group.syncChildren();
    },
  },

  methods: {
    syncFromGroup(checked: boolean, groupDisabled: boolean) {
      this.setData({
        _innerValue: checked,
        groupDisabled,
      });
    },

    onTap() {
      if (this.data.disabled || this.data.groupDisabled) return;
      const parents = this.getRelationNodes("../checkbox-group/index");
      const group = parents?.[0];
      if (group && typeof group.toggleItem === "function") {
        group.toggleItem(this.data.name);
        return;
      }
      this._triggerChange(!this.data._innerValue);
    },
  },
});
