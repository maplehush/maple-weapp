export interface CountdownOptions {
  duration?: number;
  onTick?: (remain: number) => void;
  onFinish?: () => void;
}
export interface CountdownController {
  start: (customDuration?: number) => void;
  stop: () => void;
  isRunning: () => boolean;
}

export function createCountdown(
  options: CountdownOptions = {},
): CountdownController {
  const normalize = (value: number) =>
    Number.isFinite(value) ? Math.max(1, Math.floor(value)) : 59;
  const defaultDuration = normalize(options.duration ?? 59);
  let timer: ReturnType<typeof setInterval> | null = null;
  let generation = 0;
  const stop = () => {
    generation++;
    if (timer !== null) clearInterval(timer);
    timer = null;
  };
  const start = (customDuration?: number) => {
    stop();
    const current = generation;
    let remain = normalize(customDuration ?? defaultDuration);
    const deadline = Date.now() + remain * 1000;
    timer = setInterval(() => {
      if (current !== generation) return;
      const next = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      if (next === remain) return;
      remain = next;
      if (!remain) stop();
      options.onTick?.(remain);
      if (!remain && generation === current + 1) options.onFinish?.();
    }, 1000);
    options.onTick?.(remain);
  };
  return { start, stop, isRunning: () => timer !== null };
}
