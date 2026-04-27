// src/views/HomeView.tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Input } from '../components/Input';
import { useConversionController } from '../controllers/useConversionController';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { logout } from '../store/slices/authSlice';
import { Category, Unit } from '../models/types';
import { formatResult } from '../utils/formatters';

export const HomeView = () => {
  const dispatch = useAppDispatch();
  const {
    category, setCategory,
    units, fromUnit, setFromUnit,
    toUnit, setToUnit,
    inputValue, setInputValue,
    result
  } = useConversionController();

  const categories: { id: Category; label: string }[] = [
    { id: 'length', label: 'Length' },
    { id: 'mass', label: 'Mass' },
    { id: 'temperature', label: 'Temp' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-row justify-between items-center px-6 py-4 border-b border-border">
        <Text className="text-2xl font-display text-primary">UnitCalc</Text>
        <TouchableOpacity onPress={() => dispatch(logout())}>
          <Text className="text-destructive font-sans">Logout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-6 pt-6">
        <View className="flex-row justify-between mb-8 bg-muted p-1 rounded-lg">
          {categories.map(c => (
            <TouchableOpacity
              key={c.id}
              className={`flex-1 py-2 items-center rounded-md ${category === c.id ? 'bg-primary' : ''}`}
              onPress={() => setCategory(c.id)}
            >
              <Text className={`font-sans ${category === c.id ? 'text-primary-foreground' : 'text-muted-foreground'}`}>
                {c.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View className="bg-card p-6 rounded-2xl border border-border mb-6 shadow-soft">
          <Input 
            label="Value"
            keyboardType="decimal-pad"
            value={inputValue}
            onChangeText={setInputValue}
          />

          <Text className="text-foreground font-display mb-2 mt-4">From</Text>
          <View className="flex-row flex-wrap gap-2 mb-4">
            {units.map((u: Unit) => (
              <TouchableOpacity
                key={u}
                className={`px-4 py-2 rounded-lg border ${fromUnit === u ? 'bg-secondary border-primary' : 'bg-background border-border'}`}
                onPress={() => setFromUnit(u)}
              >
                <Text className={fromUnit === u ? 'text-secondary-foreground' : 'text-foreground'}>{u}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text className="text-foreground font-display mb-2">To</Text>
          <View className="flex-row flex-wrap gap-2">
            {units.map((u: Unit) => (
              <TouchableOpacity
                key={u}
                className={`px-4 py-2 rounded-lg border ${toUnit === u ? 'bg-secondary border-primary' : 'bg-background border-border'}`}
                onPress={() => setToUnit(u)}
              >
                <Text className={toUnit === u ? 'text-secondary-foreground' : 'text-foreground'}>{u}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {result && (
          <View className="bg-primary p-6 rounded-2xl shadow-elegant items-center mb-8">
            <Text className="text-primary-foreground/80 font-sans mb-2">Result</Text>
            <Text className="text-4xl font-display text-primary-foreground mb-4 text-center">
              {formatResult(result.value)} {result.targetUnit}
            </Text>
            <View className="bg-background/20 px-4 py-2 rounded-lg w-full items-center">
              <Text className="text-primary-foreground/90 font-sans text-xs">Formula</Text>
              <Text className="text-primary-foreground font-sans mt-1 text-center">{result.formula}</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};