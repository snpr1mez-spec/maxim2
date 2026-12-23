import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../constants/theme';

// Настройки для каждого статуса
function getStatusConfig(status) {
  if (status === 'pending') {
    return { text: 'Ожидает', color: colors.WARNING, bg: 'rgba(245,158,11,0.15)' };
  }
  if (status === 'in_progress') {
    return { text: 'В работе', color: colors.PRIMARY, bg: 'rgba(37,99,235,0.15)' };
  }
  if (status === 'completed') {
    return { text: 'Готово', color: colors.SUCCESS, bg: 'rgba(34,197,94,0.15)' };
  }
  if (status === 'cancelled') {
    return { text: 'Отменено', color: colors.ERROR, bg: 'rgba(239,68,68,0.15)' };
  }
  return { text: status || '—', color: colors.TEXT_MUTED, bg: 'rgba(100,116,139,0.15)' };
}

export default function StatusBadge({ status }) {
  const cfg = getStatusConfig(status);
  return (
    <View style={[styles.badge, { backgroundColor: cfg.bg }]}>
      <Text style={[styles.text, { color: cfg.color }]}>{cfg.text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 100,       // pill-форма
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 11,
    fontWeight: 'bold',
  },
});