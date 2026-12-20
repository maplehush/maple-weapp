import { syncComponentStats } from "./component-inventory.mjs";
const { componentCount, categoryComponentCount, categoryCount } =
  await syncComponentStats();
console.log(
  `[components] ${componentCount} 个原生组件，${categoryComponentCount} 个分类入口，${categoryCount} 大分类。`,
);
