import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  View,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';

// Варианты кнопки: цвет фона, текста, рамки
function getVariantStyle(variant) {
  if (variant === 'secondary') {
    return { backgroundColor: colors.BORDER, textColor: colors.TEXT, borderColor: 'transparent' };
  }
  if (variant === 'outline') {
    return { backgroundColor: 'transparent', textColor: colors.PRIMARY, borderColor: colors.PRIMARY };
  }
  if (variant === 'danger') {
    return { backgroundColor: colors.ERROR, textColor: '#ffffff', borderColor: 'transparent' };
  }
  // primary по умолчанию
  return { backgroundColor: colors.PRIMARY, textColor: '#ffffff', borderColor: 'transparent' };
}

// Размеры: высота, отступы, размер текста
function getSizeStyle(size) {
  if (size === 'sm') return { height: 36, paddingHorizontal: 12, fontSize: 13 };
  if (size === 'lg') return { height: 56, paddingHorizontal: 24, fontSize: 17 };
  return { height: 48, paddingHorizontal: 16, fontSize: 15 }; // md по умолчанию
}

export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  style,
}) {
  const v = getVariantStyle(variant);
  const s = getSizeStyle(size);

  // Нажатие блокируем, если loading или disabled
  const handlePress = () => {
    if (loading || disabled) return;
    if (onPress) onPress();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={loading || disabled}
      activeOpacity={0.7}
      style={[
        styles.base,
        {
          backgroundColor: v.backgroundColor,
          borderColor: v.borderColor,
          height: s.height,
          paddingHorizontal: s.paddingHorizontal,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        // При загрузке показываем спиннер и скрываем текст/иконку
        <ActivityIndicator color={v.textColor} />
      ) : (
        <View style={styles.row}>
          {leftIcon ? (
            <Ionicons name={leftIcon} size={18} color={v.textColor} style={{ marginRight: 6 }} />
          ) : null}
          <Text style={{ color: v.textColor, fontSize: s.fontSize, fontWeight: '600' }}>
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});