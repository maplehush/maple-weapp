import { SuperComponent } from "../common/super-component";

SuperComponent({
  relations: {
    "../side-bar/index": {
      type: "ancestor",
    },
  },

  properties: {
    value: { type: null, value: "" },
    label: { type: String, value: "" },
    icon: { type: String, value: "" },
    badge: { type: String, value: "" },
    dot: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
  },

  data: {
    index: 0,
    active: false,
    isPrevActive: false,
    isNextActive: false,
  },

  observers: {
    value() {
      const [parent] = this.getRelationNodes("../side-bar/index");
      parent?.updateChildren();
    },
  },
  methods: {
    updateState(state: {
      index: number;
      active: boolean;
      isPrevActive: boolean;
      isNextActive: boolean;
    }) {
      this.setData(state);
    },

    onTap() {
      if (this.data.disabled) return;
      const [parent] = this.getRelationNodes("../side-bar/index");
      const val =
        this.data.value !== "" && this.data.value !== null
          ? this.data.value
          : this.data.index;
      parent?.onItemSelect(val, this.data.label);
    },
  },
});
