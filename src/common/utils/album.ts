export type MAlbumUrlItem = string | { url: string; thumb?: string };
export interface NormalizedAlbumItem {
  url: string;
  thumb: string;
  failed: boolean;
  key: string;
}
export function albumLayout(
  raw: unknown,
  column: number,
  maxCount: number,
  autoFourGrid: boolean,
) {
  const items: NormalizedAlbumItem[] = [];
  if (Array.isArray(raw))
    raw.forEach((item, index) => {
      const url =
        typeof item === "string"
          ? item
          : typeof item?.url === "string"
            ? item.url
            : "";
      if (!url.trim()) return;
      const thumb =
        typeof item?.thumb === "string" && item.thumb.trim() ? item.thumb : url;
      items.push({
        url,
        thumb,
        failed: false,
        key: JSON.stringify([index, url, thumb]),
      });
    });
  const max = Number.isFinite(maxCount) ? Math.max(1, Math.floor(maxCount)) : 9;
  const displayList = items.slice(0, max),
    actualColumn =
      autoFourGrid && displayList.length === 4
        ? 2
        : Number.isFinite(column)
          ? Math.max(1, Math.min(12, Math.floor(column)))
          : 3;
  return {
    allUrls: items.map((item) => item.url),
    displayList,
    remainCount: Math.max(0, items.length - displayList.length),
    isSingle: items.length === 1,
    actualColumn,
  };
}
