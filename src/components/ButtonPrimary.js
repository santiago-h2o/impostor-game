// src/components/ButtonPrimary.js
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography, shadows } from '../theme/theme';

const ButtonPrimary = ({ title, onPress, style }) => (
  <TouchableOpacity
    style={[styles.button, shadows.medium, style]}
    onPress={onPress}
    activeOpacity={0.8} // Feedback intuitivo
  >
    <Text style={[typography.button, { color: colors.text }]}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.accent,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ButtonPrimary;