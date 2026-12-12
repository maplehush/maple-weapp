export function addUnit(value?: string | number | null): string {
  if (value === undefined || value === null || value === '') {
    return '';
  }
  const str = String(value).trim();
  return /^-?\d+(\.\d+)?$/.test(str) ? `${str}rpx` : str;
}

export function isImagePath(val: string): boolean {
  return val.includes('/') || val.startsWith('http') || val.startsWith('data:');
}

export function buildThemeVarsStyle(themeVars?: Record<string, string | number> | null): string {
  if (!themeVars) return '';
  return Object.entries(themeVars)
    .filter(([, val]) => val !== undefined && val !== null && val !== '')
    .map(([key, val]) => {
      const prop = key.startsWith('--') ? key : `--m-${key}`;
      return `${prop}:${String(val)};`;
    })
    .join('');
}
