
export interface User {
  username: string;
}

export type Category = 'length' | 'mass' | 'temperature';

export type LengthUnit = 'mm' | 'cm' | 'm' | 'km' | 'in' | 'ft' | 'mi';
export type MassUnit = 'mg' | 'g' | 'kg' | 'lb' | 'oz';
export type TempUnit = 'C' | 'F' | 'K';

export type Unit = LengthUnit | MassUnit | TempUnit;

export interface ConversionResult {
  value: number;
  sourceUnit: Unit;
  targetUnit: Unit;
  formula: string;
}