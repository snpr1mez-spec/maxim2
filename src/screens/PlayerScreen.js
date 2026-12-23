import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/theme';

export default function PlayerScreen({ navigation }) {
  return (
    <View style={styles.box}>
      {/* Кастомная стрелка назад */}
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color={colors.TEXT} />
      </TouchableOpacity>

      <Text style={styles.title}>Плеер</Text>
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
  backBtn: {
    position: 'absolute',
    top: 50,
    left: 16,
  },
  title: {
    color: colors.TEXT,
    fontSize: 24,
    fontWeight: 'bold',
  },
});