/**
 * SettingsCard — white bordered rounded container used by the Preferences,
 * Show on Calendar, and Jump to Date sections of CalendarSettingsScreen.
 */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import SALON_COLORS from '../constants/salonTheme';

const SettingsCard = ({ children, style }) => <View style={[styles.card, style]}>{children}</View>;

const styles = StyleSheet.create({
  card: {
    backgroundColor: SALON_COLORS.background,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: SALON_COLORS.border,
    overflow: 'hidden',
  }, 
});

export default SettingsCard;
