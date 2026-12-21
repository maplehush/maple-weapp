import { COMPONENT_COUNT } from "../../../../example/pages/shared/component-stats";
import { computed } from "vue";
import { useData } from "vitepress";
import type { ComponentEntry } from "./component-search";
export interface CatalogGroup {
  text: string;
  items: Array<{ text: string; link: string }>;
}
export function useComponentCatalog() {
  const { theme } = useData();
  const groups = computed<CatalogGroup[]>(() => {
    const sidebar = theme.value.sidebar;
    const raw = Array.isArray(sidebar)
      ? sidebar
      : sidebar && typeof sidebar === "object"
        ? (sidebar as Record<string, unknown>)["/components/"]
        : [];
    if (!Array.isArray(raw)) return [];
    return (raw as CatalogGroup[])
      .map((group) => ({
        text: group.text,
        items: (group.items || []).filter(
          (item) =>
            /^\/components\/[a-z-]+(?:\.html)?$/.test(item.link || "") &&
            !item.link.includes("/overview"),
        ),
      }))
      .filter((group) => group.items.length);
  });
  const entries = computed<ComponentEntry[]>(() =>
    groups.value.flatMap((group) =>
      group.items.map((item) => {
        const index = item.text.indexOf(" ");
        return {
          ...item,
          en: index < 0 ? item.text : item.text.slice(0, index),
          zh: index < 0 ? "" : item.text.slice(index + 1),
          group: group.text,
        };
      }),
    ),
  );
  const totalCount = computed(
    () => new Set(entries.value.map((entry) => entry.link)).size,
  );
  const categoryCount = computed(
    () => groups.value.filter((group) => group.text !== "主题配置").length,
  );
  return { groups, entries, totalCount, categoryCount, nativeCount: COMPONENT_COUNT };
}
