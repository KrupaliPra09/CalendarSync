/**
 * FilterPillButton — "☰ Filter ⌄" pill used by the "Filter by category" row.
 * Purely presentational per the settings-sheet design; onPress is a no-op
 * unless the caller supplies one (no filtering logic is implemented here).
 */
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import SlidersIcon from './SlidersIcon';
import SALON_COLORS from '../constants/salonTheme';
import FONTS from '../constants/fonts';

const FilterPillButton = ({ label = 'Filter', onPress = () => {} }) => (
  <TouchableOpacity style={styles.pill} onPress={onPress} activeOpacity={0.7}>
    <SlidersIcon size={14} color={SALON_COLORS.textPrimary} />
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.chevron}>⌄</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: SALON_COLORS.border,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  label: {
    marginLeft: 8,
    marginRight: 4,
    fontSize: 15,
    fontFamily: FONTS.semiBold,
    color: SALON_COLORS.textPrimary,
  },
  chevron: {
    fontSize: 13,
    color: SALON_COLORS.textPrimary,
  },
});

export default FilterPillButton;
