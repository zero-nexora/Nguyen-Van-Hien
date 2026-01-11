export const parseNumber = (value: any, defaultValue: number) =>
  value ? Number(value) : defaultValue;