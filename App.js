import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import StackNavigator from './src/navigation/StackNavigator';
import { colors } from './src/constants/theme';

// Кастомная тема навигации
const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.BACKGROUND, // системный фон
    card: colors.CARD,
    text: colors.TEXT,
    border: colors.BORDER,
    primary: colors.PRIMARY,
  },
};

export default function App() {
  return (
    <NavigationContainer theme={MyTheme}>
      <StackNavigator />
    </NavigationContainer>
  );
}