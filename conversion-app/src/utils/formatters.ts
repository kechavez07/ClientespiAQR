// src/utils/formatters.ts
export const formatResult = (value: number): string => {
  if (Number.isInteger(value)) {
    return value.toString();
  }
  return parseFloat(value.toFixed(6)).toString();
};