export interface MPickerOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}
export function normalizeColumns(columns: unknown[]): MPickerOption[][] {
  if (!Array.isArray(columns) || !columns.length) return [];
  const matrix = Array.isArray(columns[0]) ? columns : [columns];
  return matrix.map((col) =>
    Array.isArray(col)
      ? col
          .filter((item) => item !== null && item !== undefined)
          .map((item) =>
            typeof item === "object"
              ? {
                  label: String(item.label ?? ""),
                  value: item.value ?? item.label ?? "",
                  disabled: Boolean(item.disabled),
                }
              : { label: String(item), value: item },
          )
      : [],
  );
}
