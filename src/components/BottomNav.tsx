import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, TYPOGRAPHY } from './theme';

type Props = {
  active: 'inicio' | 'favoritos' | 'carrito' | 'perfil';
};

const BottomNav = ({ active }: Props) => {
  const items: Array<{ key: Props['active']; icon: string; label: string }> = [
    { key: 'inicio', icon: '⌂', label: 'Inicio' },
    { key: 'favoritos', icon: '♡', label: 'Favoritos' },
    { key: 'carrito', icon: '▣', label: 'Carrito' },
    { key: 'perfil', icon: '◯', label: 'Perfil' },
  ];

  return (
    <View style={styles.container}>
      {items.map((item) => {
        const isActive = item.key === active;
        return (
          <View key={item.key} style={styles.item}>
            <Text style={[styles.icon, isActive && styles.iconActive]}>{item.icon}</Text>
            <Text style={[styles.label, isActive && styles.labelActive]}>{item.label}</Text>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 70,
    borderTopWidth: 1,
    marginBottom: 10,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.background,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  item: {
    alignItems: 'center',
    gap: 0,
  },
  icon: {
    ...TYPOGRAPHY.small,
    color: COLORS.textSecondary,
  },
  iconActive: {
    color: COLORS.primary,
  },
  label: {
    ...TYPOGRAPHY.small,
    color: COLORS.textSecondary,
  },
  labelActive: {
    color: COLORS.primary,
  },
});

export default BottomNav;
