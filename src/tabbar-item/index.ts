import { SuperComponent } from "../common/super-component";

interface TabbarParentInstance {
  onChildTap: (value: string, index?: number) => void;
  getRelationNodes: (relation: string) => unknown[];
  syncChildren: () => void;
}

SuperComponent({
  externalClasses: ["m-class-active"],
  properties: {
    name: { type: String, optionalTypes: [null], value: null },
    dot: { type: Boolean, value: false },
    badge: { type: null, value: "" },
    value: { type: String, value: "" },
    icon: { type: String, value: "" },
    label: { type: String, value: "" },
    disabled: { type: Boolean, value: false },
  },
  data: { active: false },
  relations: { "../tabbar/index": { type: "ancestor" } },
  observers: {
    "value, name"() {
      const parents = this.getRelationNodes(
        "../tabbar/index",
      ) as unknown as TabbarParentInstance[];
      parents.forEach((parent) => parent.syncChildren());
    },
  },
  methods: {
    setActive(active: boolean) {
      this.setData({ active });
    },
    onTap() {
      if (this.data.disabled) return;
      const parents = this.getRelationNodes(
        "../tabbar/index",
      ) as unknown as TabbarParentInstance[];
      parents.forEach((parent) =>
        parent.onChildTap(
          this.data.name ?? this.data.value,
          parent.getRelationNodes("../tabbar-item/index").indexOf(this),
        ),
      );
    },
  },
});
