import { SuperComponent } from "../common/super-component";

export type DividerAlign = "left" | "center" | "right";

SuperComponent({
  externalClasses: ["m-class-content"],
  properties: {
    direction: { type: String, value: "horizontal" },
    color: { type: String, value: "" },
    content: {
      type: String,
      value: "",
    },
    align: {
      type: String,
      value: "center" as DividerAlign,
    },
    dashed: {
      type: Boolean,
      value: false,
    },
  },
});
