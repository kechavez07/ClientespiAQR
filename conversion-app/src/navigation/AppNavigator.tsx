// src/navigation/AppNavigator.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppSelector } from '../hooks/useAppDispatch';
import { LoginView } from '../views/LoginView';
import { HomeView } from '../views/HomeView';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <Stack.Screen name="Login" component={LoginView} />
        ) : (
          <Stack.Screen name="Home" component={HomeView} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;