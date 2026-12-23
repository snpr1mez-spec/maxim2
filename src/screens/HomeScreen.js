import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../constants/theme';

export default function HomeScreen() {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>Подкасты</Text>
      <Text style={styles.subtitle}>Здесь будет список подкастов</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    backgroundColor: colors.BACKGROUND,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: colors.TEXT,
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    color: colors.TEXT_MUTED,
    fontSize: 14,
    marginTop: 8,
  },
});