/**
 * AppButton — primary/secondary/destructive button used across screens.
 */
import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import COLORS from '../constants/colors';

const VARIANT_STYLES = {
  primary: { bg: COLORS.primary, fg: '#FFFFFF' },
  secondary: { bg: COLORS.primaryLight, fg: COLORS.primaryDark },
  danger: { bg: COLORS.danger, fg: '#FFFFFF' },
  ghost: { bg: 'transparent', fg: COLORS.textSecondary },
};

const AppButton = ({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
  fullWidth = true,
}) => {
  const palette = VARIANT_STYLES[variant] || VARIANT_STYLES.primary;
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={isDisabled}
      style={[
        styles.button,
        { backgroundColor: palette.bg },
        !fullWidth && styles.inline,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={palette.fg} />
      ) : (
        <Text style={[styles.label, { color: palette.fg }]}>{label}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  inline: {
    alignSelf: 'flex-start',
    height: 44,
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});

export default AppButton;
