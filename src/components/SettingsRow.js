/**
 * SettingsRow — label on the left, arbitrary control on the right, optional
 * bottom divider. One row inside a SettingsCard.
 */
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import SALON_COLORS from '../constants/salonTheme';
import FONTS from '../constants/fonts';

const SettingsRow = ({ label, children, showDivider = true }) => (
  <View style={[styles.row, showDivider && styles.divider]}>
    <Text style={styles.label} numberOfLines={1}>
      {label}
    </Text>
    {children}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    paddingHorizontal: 20,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: SALON_COLORS.border,
  },
  label: {
    fontSize: 16,
    fontFamily: FONTS.medium,
    color: SALON_COLORS.textPrimary,
    flexShrink: 1,
    marginRight: 12,
  },
});

export default SettingsRow;
