/**
 * TimeFormatToggle — "12h / 24h" two-option pill switch for the Time
 * format row. Same visual language as ViewSwitcher's segmented control,
 * sized down for an inline row control.
 */
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import SALON_COLORS from '../constants/salonTheme';
import FONTS from '../constants/fonts';

const OPTIONS = [
  { key: '12h', label: '12h' },
  { key: '24h', label: '24h' },
];

const TimeFormatToggle = ({ value, onChange = () => {} }) => {
  const [internalValue, setInternalValue] = useState('24h');
  const selected = value !== undefined ? value : internalValue;

  const handlePress = key => {
    if (key === selected) return;
    if (value === undefined) {
      setInternalValue(key);
    }
    onChange(key);
  };

  return (
    <View style={styles.track}>
      {OPTIONS.map(option => {
        const isActive = option.key === selected;
        return (
          <TouchableOpacity
            key={option.key}
            style={[styles.segment, isActive && styles.segmentActive]}
            onPress={() => handlePress(option.key)}
            activeOpacity={0.8}
          >
            <Text style={[styles.text, isActive && styles.textActive]}>{option.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    backgroundColor: SALON_COLORS.segmentTrack,
    borderRadius: 17,
    padding: 3,
  },
  segment: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 14,
  },
  segmentActive: {
    backgroundColor: SALON_COLORS.background,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  text: {
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: SALON_COLORS.textSecondary,
  },
  textActive: {
    color: SALON_COLORS.textPrimary,
  },
});

export default TimeFormatToggle;
