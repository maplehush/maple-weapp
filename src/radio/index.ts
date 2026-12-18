import { SuperComponent } from "../common/super-component";

SuperComponent({
  externalClasses: ['m-class-icon', 'm-class-content'],
  relations: {
    "../radio-group/index": {
      type: "ancestor",
      unlinked() {
        this.setData({ checked: false, groupDisabled: false });
      },
    },
  },

  properties: {
    name: {
      type: String,
      value: "",
    },
    label: {
      type: String,
      value: "",
    },
    disabled: {
      type: Boolean,
      value: false,
    },
  },

  data: {
    checked: false,
    groupDisabled: false,
  },

  observers: {
    name() {
      const group = this.getRelationNodes("../radio-group/index")?.[0];
      if (group && typeof group.syncChildren === "function")
        group.syncChildren();
    },
  },

  methods: {
    syncFromGroup(checked: boolean, groupDisabled: boolean) {
      this.setData({ checked, groupDisabled });
    },

    onTap() {
      if (this.data.disabled || this.data.groupDisabled) return;
      const parents = this.getRelationNodes("../radio-group/index");
      const group = parents?.[0];
      if (group && typeof group.selectItem === "function") {
        group.selectItem(this.data.name);
      }
    },
  },
});
