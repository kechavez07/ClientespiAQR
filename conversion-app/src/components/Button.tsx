// src/components/Button.tsx
import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import type { TouchableOpacityProps } from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'destructive';
}

export const Button: React.FC<ButtonProps> = ({ title, variant = 'primary', ...props }) => {
  const baseClasses = "py-3 px-6 rounded-lg items-center justify-center";
  const variants = {
    primary: "bg-primary",
    secondary: "bg-secondary",
    destructive: "bg-destructive",
  };
  const textVariants = {
    primary: "text-primary-foreground",
    secondary: "text-secondary-foreground",
    destructive: "text-destructive-foreground",
  };

  return (
    <TouchableOpacity className={`${baseClasses} ${variants[variant]}`} {...props}>
      <Text className={`${textVariants[variant]} font-display text-lg`}>{title}</Text>
    </TouchableOpacity>
  );
};