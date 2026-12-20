export interface MCountDownTimeData {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  milliseconds: number;
}
export function parseTimeData(time: number): MCountDownTimeData {
  const safe = Number.isFinite(time) ? Math.max(0, Math.floor(time)) : 0;
  return {
    days: Math.floor(safe / 86400000),
    hours: Math.floor(safe / 3600000) % 24,
    minutes: Math.floor(safe / 60000) % 60,
    seconds: Math.floor(safe / 1000) % 60,
    milliseconds: safe % 1000,
  };
}
export function countdownDisplay(remain: number, format: string) {
  const timeData = parseTimeData(remain),
    showDays = format.includes("DD") && timeData.days > 0,
    hours = format.includes("DD")
      ? timeData.hours
      : timeData.hours + timeData.days * 24,
    pad = (n: number) => String(n).padStart(2, "0");
  const tokens: Record<string, string> = {
    DD: pad(timeData.days),
    HH: pad(hours),
    mm: pad(timeData.minutes),
    ss: pad(timeData.seconds),
    SSS: String(timeData.milliseconds).padStart(3, "0"),
    SS: String(Math.floor(timeData.milliseconds / 10)).padStart(2, "0"),
    S: String(Math.floor(timeData.milliseconds / 100)),
  };
  return {
    timeData,
    formattedTime: format.replace(
      /DD|HH|mm|ss|SSS|SS|S/g,
      (token) => tokens[token],
    ),
    parts: {
      dd: pad(timeData.days),
      hh: pad(showDays ? timeData.hours : timeData.hours + timeData.days * 24),
      mm: pad(timeData.minutes),
      ss: pad(timeData.seconds),
      showDays,
    },
  };
}
export function createCountDownClock(
  onChange: (remain: number) => void,
  onFinish: () => void,
) {
  let timer: ReturnType<typeof setTimeout> | undefined,
    remain = 0,
    end = 0,
    running = false,
    hidden = false,
    version = 0,
    millisecond = false,
    disposed = false;
  const clear = () => {
    if (timer !== undefined) clearTimeout(timer);
    timer = undefined;
  };
  const tick = () => {
    if (!running || disposed) return;
    clear();
    const current = version;
    remain = Math.max(0, end - Date.now());
    if (remain === 0) running = false;
    onChange(remain);
    if (current !== version || disposed) return;
    if (remain === 0) {
      onFinish();
      return;
    }
    if (!hidden)
      timer = setTimeout(
        () => {
          if (current === version) tick();
        },
        millisecond ? 30 : Math.max(20, remain % 1000 || 1000),
      );
  };
  const api = {
    start() {
      if (disposed || running || remain <= 0) return;
      version++;
      running = true;
      end = Date.now() + remain;
      tick();
    },
    pause() {
      if (disposed) return;
      version++;
      if (running) remain = Math.max(0, end - Date.now());
      running = false;
      clear();
      onChange(remain);
    },
    reset(value: number, auto = false) {
      if (disposed) return;
      version++;
      running = false;
      clear();
      remain = Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
      const current = version;
      onChange(remain);
      if (auto && current === version) api.start();
    },
    setMillisecond(value: boolean) {
      millisecond = value;
      if (running) tick();
    },
    hide() {
      hidden = true;
      clear();
    },
    show() {
      hidden = false;
      if (running) tick();
    },
    refresh() {
      if (running) tick();
      else if (!disposed) onChange(remain);
    },
    dispose() {
      disposed = true;
      version++;
      running = false;
      clear();
    },
  };
  return api;
}
