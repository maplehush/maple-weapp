import { SuperComponent } from "../common/super-component";

SuperComponent({
  relations: {
    "../indexes/index": { type: "ancestor" },
    "../index-list/index": { type: "ancestor" },
  },
  observers: {
    index() {
      const [parent] = [
        ...this.getRelationNodes("../indexes/index"),
        ...this.getRelationNodes("../index-list/index"),
      ];
      parent?.refreshAnchors();
    },
  },
  properties: {
    index: { type: String, value: "" },
    sticky: { type: Boolean, value: true },
  },
});
