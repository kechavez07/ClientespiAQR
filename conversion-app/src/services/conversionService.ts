// src/services/conversionService.ts
import { Unit, Category, ConversionResult } from '../models/types';

const LENGTH_FACTORS: Record<string, number> = {
  mm: 0.001, cm: 0.01, m: 1, km: 1000,
  in: 0.0254, ft: 0.3048, mi: 1609.344,
};

const MASS_FACTORS: Record<string, number> = {
  mg: 0.001, g: 1, kg: 1000,
  lb: 453.59237, oz: 28.349523125,
};

export const convert = (value: number, from: Unit, to: Unit, category: Category): ConversionResult => {
  let result = 0;
  let formula = '';

  if (category === 'length') {
    const baseValue = value * LENGTH_FACTORS[from];
    result = baseValue / LENGTH_FACTORS[to];
    formula = `${value} * (${LENGTH_FACTORS[from]} / ${LENGTH_FACTORS[to]})`;
  } else if (category === 'mass') {
    const baseValue = value * MASS_FACTORS[from];
    result = baseValue / MASS_FACTORS[to];
    formula = `${value} * (${MASS_FACTORS[from]} / ${MASS_FACTORS[to]})`;
  } else if (category === 'temperature') {
    if (from === 'C' && to === 'F') { result = (value * 9/5) + 32; formula = `(${value} * 9/5) + 32`; }
    else if (from === 'F' && to === 'C') { result = (value - 32) * 5/9; formula = `(${value} - 32) * 5/9`; }
    else if (from === 'C' && to === 'K') { result = value + 273.15; formula = `${value} + 273.15`; }
    else if (from === 'K' && to === 'C') { result = value - 273.15; formula = `${value} - 273.15`; }
    else if (from === 'F' && to === 'K') { result = (value - 32) * 5/9 + 273.15; formula = `(${value} - 32) * 5/9 + 273.15`; }
    else if (from === 'K' && to === 'F') { result = (value - 273.15) * 9/5 + 32; formula = `(${value} - 273.15) * 9/5 + 32`; }
    else { result = value; formula = `${value}`; }
  }

  return {
    value: Number(result.toFixed(6)),
    sourceUnit: from,
    targetUnit: to,
    formula
  };
};

export const getUnits = (category: Category): Unit[] => {
  switch (category) {
    case 'length': return ['mm', 'cm', 'm', 'km', 'in', 'ft', 'mi'];
    case 'mass': return ['mg', 'g', 'kg', 'lb', 'oz'];
    case 'temperature': return ['C', 'F', 'K'];
  }
};