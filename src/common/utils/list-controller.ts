export type MScrollLoadStatus = "idle" | "loading" | "no-more" | "error";
export interface MListFetchParams {
  page: number;
  pageSize: number;
}
export interface MListFetchResult<T> {
  items: T[];
  total?: number;
  hasMore?: boolean;
}
export interface MListControllerOptions<T> {
  pageSize?: number;
  initialPage?: number;
  chunked?: boolean;
  minCountToShowNoMore?: number;
  dataKey?: string;
  fetcher: (params: MListFetchParams) => Promise<MListFetchResult<T>>;
  onPatch: (patch: Record<string, unknown>) => void;
}
export interface MListController<T> {
  init(): Promise<void>;
  refresh(): Promise<void>;
  reload(): Promise<void>;
  loadMore(): Promise<void>;
  retry(): Promise<void>;
  reset(): void;
  getCount(): number;
  getItems(): T[];
  /** 丢弃在途响应并停止通知，用于页面/组件卸载。 */
  dispose(): void;
}
const integer = (value: number | undefined, fallback: number, min: number) =>
  Number.isFinite(value) ? Math.max(min, Math.floor(value!)) : fallback;
export function createListController<T>(
  options: MListControllerOptions<T>,
): MListController<T> {
  const pageSize = integer(options.pageSize, 20, 1),
    initialPage = integer(options.initialPage, 1, 0);
  const chunked = options.chunked ?? true,
    dataKey = options.dataKey ?? (chunked ? "pages" : "list");
  // Only allow setData paths; reject prototype keys and paths that overlap status fields.
  if (
    !/^[A-Za-z_$][\w$]*(?:(?:\.[A-Za-z_$][\w$]*)|(?:\[\d+\]))*$/.test(
      dataKey,
    ) ||
    /(?:^|\.)(?:__proto__|prototype|constructor)(?:\.|\[|$)/.test(dataKey) ||
    [
      "skeleton",
      "empty",
      "emptyPreset",
      "reloading",
      "refreshing",
      "loadStatus",
      "totalCount",
    ].includes(dataKey.split(/[.[]/, 1)[0])
  )
    throw new Error("dataKey 必须是独立的合法 setData 数据路径");
  const minimum = integer(options.minCountToShowNoMore, 0, 0);
  let currentPage = initialPage - 1,
    sequence = 0,
    count = 0,
    chunks: T[][] = [];
  let hasLoaded = false,
    exhausted = false,
    busy = false,
    disposed = false;
  let status: MScrollLoadStatus = "idle";
  let failed:
    | { page: number; trigger: "init" | "refresh" | "reload" | "more" }
    | undefined;
  const endStatus = (): MScrollLoadStatus =>
    exhausted && count > 0 && count >= minimum ? "no-more" : "idle";
  const run = async (
    page: number,
    trigger: "init" | "refresh" | "reload" | "more",
  ): Promise<void> => {
    if (disposed) return;
    const seq = ++sequence,
      first = page === initialPage;
    busy = true;
    status = trigger === "more" ? "loading" : "idle";
    // Always reset all transient flags so a superseded refresh cannot leave its spinner running.
    options.onPatch({
      skeleton:
        trigger === "init" ||
        (trigger === "reload" && (!hasLoaded || count === 0)),
      empty:
        trigger === "more" || trigger === "refresh"
          ? hasLoaded && count === 0
          : false,
      emptyPreset: "empty",
      reloading: trigger === "reload" && count > 0,
      refreshing: trigger === "refresh",
      loadStatus: status,
    });
    if (disposed || seq !== sequence) return;
    let response: MListFetchResult<T>;
    try {
      response = await options.fetcher({ page, pageSize });
    } catch {
      if (disposed || seq !== sequence) return;
      busy = false;
      failed = { page, trigger };
      status = first ? endStatus() : "error";
      options.onPatch({
        skeleton: false,
        reloading: false,
        refreshing: false,
        empty: count === 0,
        emptyPreset: count === 0 ? "error" : "empty",
        loadStatus: status,
      });
      return;
    }
    if (disposed || seq !== sequence) return;
    const items = Array.isArray(response?.items) ? response.items.slice() : [];
    const patch: Record<string, unknown> = {
      skeleton: false,
      reloading: false,
      refreshing: false,
    };
    if (first) {
      chunks = items.length ? [items] : [];
      count = items.length;
      patch[dataKey] = chunked ? chunks.slice() : items.slice();
    } else {
      const index = chunks.length;
      chunks.push(items);
      count += items.length;
      patch[chunked ? `${dataKey}[${index}]` : dataKey] = chunked
        ? items
        : chunks.flat();
    }
    currentPage = page;
    hasLoaded = true;
    busy = false;
    failed = undefined;
    exhausted =
      typeof response?.hasMore === "boolean"
        ? !response.hasMore
        : Number.isFinite(response?.total)
          ? count >= Math.max(0, response.total!)
          : items.length < pageSize;
    // A server returning an empty page must not cause an infinite automatic paging loop.
    if (items.length === 0) exhausted = true;
    status = endStatus();
    Object.assign(patch, {
      empty: count === 0,
      emptyPreset: "empty",
      loadStatus: status,
      totalCount: count,
    });
    options.onPatch(patch);
  };
  return {
    init: () => run(initialPage, "init"),
    refresh: () => run(initialPage, "refresh"),
    reload: () => run(initialPage, "reload"),
    loadMore: async () => {
      if (disposed || busy || exhausted || status === "error") return;
      await run(
        hasLoaded ? currentPage + 1 : initialPage,
        hasLoaded ? "more" : "init",
      );
    },
    retry: async () => {
      if (disposed || busy) return;
      if (failed) await run(failed.page, failed.trigger);
      else if (!hasLoaded || count === 0) await run(initialPage, "init");
    },
    reset() {
      if (disposed) return;
      sequence++;
      busy = false;
      currentPage = initialPage - 1;
      count = 0;
      chunks = [];
      status = "idle";
      hasLoaded = exhausted = false;
      failed = undefined;
      options.onPatch({
        [dataKey]: [],
        skeleton: false,
        reloading: false,
        refreshing: false,
        empty: false,
        emptyPreset: "empty",
        loadStatus: "idle",
        totalCount: 0,
      });
    },
    getCount: () => count,
    getItems: () => chunks.flat(),
    dispose() {
      disposed = true;
      sequence++;
      busy = false;
      chunks = [];
      count = 0;
    },
  };
}
