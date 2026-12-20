import { SuperComponent } from "../common/super-component";

SuperComponent({
  externalClasses: ["m-class-icon", "m-class-text"],

  relations: {
    "../grid/index": {
      type: "ancestor",
    },
  },

  properties: {
    text: { type: String, value: "" },
    description: { type: String, value: "" },
    icon: { type: String, value: "" },
    iconColor: { type: String, value: "" },
    iconSize: { type: String, value: "48rpx" },
    badge: { type: String, value: "" },
    dot: { type: Boolean, value: false },
  },

  data: {
    border: true,
    square: false,
    direction: "vertical",
    clickable: true,
    hasGutter: false,
  },

  methods: {
    updateFromParent(cfg: {
      border: boolean;
      square: boolean;
      direction: string;
      clickable: boolean;
      hasGutter: boolean;
    }) {
      this.setData(cfg);
    },

    onTap() {
      this.$emit("click", { text: this.data.text });
    },
  },
});
