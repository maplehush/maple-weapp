export type MThemeMode = 'light' | 'dark';

export interface PortalThemeSnapshot {
  theme: MThemeMode;
  varsStyle: string;
}

type ThemeListener = (snapshot: PortalThemeSnapshot) => void;

let currentSnapshot: PortalThemeSnapshot = {
  theme: 'light',
  varsStyle: '',
};

const listeners = new Set<ThemeListener>();

export function getPortalTheme(): PortalThemeSnapshot {
  return currentSnapshot;
}

export function updatePortalTheme(next: PortalThemeSnapshot): void {
  if (next.theme === currentSnapshot.theme && next.varsStyle === currentSnapshot.varsStyle) {
    return;
  }
  currentSnapshot = next;
  listeners.forEach((fn) => fn(currentSnapshot));
}

export function subscribePortalTheme(listener: ThemeListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
