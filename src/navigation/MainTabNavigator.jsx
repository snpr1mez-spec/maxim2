import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors, sizes } from '../constants/theme';

import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import LibraryScreen from '../screens/LibraryScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

// Выбираем иконку по имени вкладки
function getIcon(routeName) {
  if (routeName === 'Search') return 'search';
  if (routeName === 'Library') return 'library';
  if (routeName === 'Profile') return 'person';
  return 'home';
}

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false, // без стандартной шапки
        tabBarStyle: {
          backgroundColor: colors.CARD,
          height: sizes.TAB_HEIGHT,        // 64px по документу
          borderTopColor: colors.BORDER,
          borderTopWidth: 1,
          elevation: 8,                    // тень Android
          shadowColor: '#000',             // тень iOS
          shadowOpacity: 0.25,
          shadowRadius: 6,
        },
        tabBarActiveTintColor: colors.PRIMARY,       // активная — синяя
        tabBarInactiveTintColor: colors.TEXT_MUTED,  // неактивная — серая
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={getIcon(route.name)} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Подкасты' }} />
      <Tab.Screen name="Search" component={SearchScreen} options={{ title: 'Поиск' }} />
      <Tab.Screen name="Library" component={LibraryScreen} options={{ title: 'Библиотека' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Профиль' }} />
    </Tab.Navigator>
  );
}