// src/views/LoginView.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { useAuthController } from '../controllers/useAuthController';

export const LoginView = () => {
  const { username, setUsername, password, setPassword, error, handleLogin } = useAuthController();

  return (
    <SafeAreaView className="flex-1 bg-background justify-center px-6">
      <View className="bg-card p-6 rounded-2xl border border-border shadow-soft">
        <Text className="text-3xl font-display text-primary mb-8 text-center">UnitCalc</Text>
        
        <Input 
          label="Username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />
        
        <Input 
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={error}
        />
        
        <View className="mt-4">
          <Button title="Login" onPress={handleLogin} />
        </View>
      </View>
    </SafeAreaView>
  );
};