export interface ComponentEntry {
  en: string;
  zh: string;
  text: string;
  link: string;
  group: string;
}
export const normalizeSearch = (value: string) =>
  value.toLowerCase().replace(/[\s_\-]+/g, "");
/** Prefer exact names, then prefixes, substrings and ordered fuzzy matches. */
export function searchRank(entry: ComponentEntry, query: string): number {
  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map(normalizeSearch);
  if (!tokens.length) return 0;
  const name = normalizeSearch(entry.en);
  const slug = normalizeSearch(entry.link.split("/").pop() || "");
  const haystack = normalizeSearch(
    `${entry.text} ${entry.link} ${entry.group}`,
  );
  let rank = 0;
  for (const token of tokens) {
    if (name === token || slug === token) continue;
    if (name.startsWith(token) || slug.startsWith(token)) {
      rank += 1;
      continue;
    }
    if (haystack.includes(token)) {
      rank += 2;
      continue;
    }
    let offset = 0;
    for (const char of haystack) if (char === token[offset]) offset++;
    if (offset !== token.length) return Infinity;
    rank += 3;
  }
  return rank;
}
