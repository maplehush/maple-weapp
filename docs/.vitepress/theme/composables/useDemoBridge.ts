type LocateHandler = (targetId: string) => void;

const listeners = new Set<LocateHandler>();

export function useDemoBridge() {
  function locateInPhone(targetId: string) {
    if (!targetId) return;
    listeners.forEach((fn) => fn(targetId));
  }

  function onLocateInPhone(handler: LocateHandler) {
    listeners.add(handler);
    return () => {
      listeners.delete(handler);
    };
  }

  return {
    locateInPhone,
    onLocateInPhone,
  };
}
