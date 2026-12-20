/** Geometry-based scroll synchronization shared by native and web demos. */
export function createScrollLink(sync: (index: number) => void) {
  let tops: number[] = [],
    height = 0,
    locked = false,
    disposed = false,
    lockTimer: ReturnType<typeof setTimeout> | undefined,
    scrollTimer: ReturnType<typeof setTimeout> | undefined;
  let revision = 0;
  const clearScroll = () => {
    revision++;
    if (scrollTimer !== undefined) clearTimeout(scrollTimer);
    scrollTimer = undefined;
  };
  return {
    geometry(positions: number[], viewport: number) {
      tops = positions;
      height = viewport;
      clearScroll();
    },
    tap() {
      if (disposed) return;
      clearScroll();
      locked = true;
      if (lockTimer !== undefined) clearTimeout(lockTimer);
      lockTimer = setTimeout(() => {
        locked = false;
        lockTimer = undefined;
      }, 360);
    },
    release() {
      locked = false;
      if (lockTimer !== undefined) clearTimeout(lockTimer);
      lockTimer = undefined;
    },
    scroll(top: number, scrollHeight: number) {
      if (disposed || locked || !tops.length) return;
      clearScroll();
      const token = revision;
      scrollTimer = setTimeout(() => {
        if (disposed || locked || token !== revision) return;
        let index = 0;
        if (
          height > 0 &&
          scrollHeight > height &&
          top + height >= scrollHeight - 12
        )
          index = tops.length - 1;
        else
          for (let i = tops.length - 1; i >= 0; i--)
            if (top + 20 >= tops[i]) {
              index = i;
              break;
            }
        sync(index);
      }, 120);
    },
    dispose() {
      disposed = true;
      clearScroll();
      if (lockTimer !== undefined) clearTimeout(lockTimer);
      lockTimer = undefined;
    },
  };
}
