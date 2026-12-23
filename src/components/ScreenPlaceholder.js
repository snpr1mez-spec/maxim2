import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../constants/theme';

// Заглушка: пишет название экрана по центру
export default function ScreenPlaceholder({ title }) {
  return (
    <View style={styles.box}>
      <Text style={styles.text}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flex: 1,                    // на весь экран
    backgroundColor: colors.BACKGROUND,
    justifyContent: 'center',   // центр по вертикали
    alignItems: 'center',       // центр по горизонтали
  },
  text: {
    color: colors.TEXT,
    fontSize: 24,
    fontWeight: 'bold',
  },
});