// src/components/Input.tsx
import React from 'react';
import { TextInput, View, Text } from 'react-native';
import type { TextInputProps } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, style, ...props }) => (
  <View className="w-full mb-4">
    {label && <Text className="text-foreground font-display mb-2">{label}</Text>}
    <TextInput
      className="w-full bg-input text-foreground px-4 py-3 rounded-lg border border-border font-sans"
      placeholderTextColor="#888"
      {...props}
    />
    {error && <Text className="text-destructive text-sm mt-1">{error}</Text>}
  </View>
);