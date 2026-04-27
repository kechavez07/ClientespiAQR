import { useState, useMemo, useEffect } from 'react';
import { Category, Unit, ConversionResult } from '../models/types';
import { convert, getUnits } from '../services/conversionService';

export const useConversionController = () => {
  const [category, setCategory] = useState<Category>('length');
  const [fromUnit, setFromUnit] = useState<Unit>('m');
  const [toUnit, setToUnit] = useState<Unit>('ft');
  const [inputValue, setInputValue] = useState('');

  const units = useMemo(() => getUnits(category), [category]);

  useEffect(() => {
    setFromUnit(units[0]);
    setToUnit(units[1] || units[0]);
  }, [category, units]);

  const result: ConversionResult | null = useMemo(() => {
    if (!inputValue || isNaN(Number(inputValue))) {
      return null;
    }
    const value = parseFloat(inputValue);
    if (value === 0) {
      return null;
    }
    return convert(value, fromUnit, toUnit, category);
  }, [inputValue, fromUnit, toUnit, category]);

  return {
    category,
    setCategory,
    units,
    fromUnit,
    setFromUnit,
    toUnit,
    setToUnit,
    inputValue,
    setInputValue,
    result,
  };
};
