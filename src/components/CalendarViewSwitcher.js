/**
 * CalendarViewSwitcher — 2x2 "Day / 3 Day / Week / Month" button grid,
 * matching designs/cal-setting.png. Controls CalendarSettingsScreen's
 * `viewMode` state: pass `value` + `onChange` to drive which of
 * MonthCalendarView / DayCalendarView / a placeholder renders below it.
 *
 * (This supersedes an earlier single-row pill version of the same idea —
 * consolidated into one component so there's only one Day/3 Day/Week/Month
 * selector in the app.)
 */
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CalendarIcon from './CalendarIcon';
import SALON_COLORS from '../constants/salonTheme';
import FONTS from '../constants/fonts';
import { CALENDAR_VIEW_OPTIONS } from '../constants/calendarSettings';

const CalendarViewSwitcher = ({ value, onChange = () => {} }) => {
  const [internalValue, setInternalValue] = useState('month');
  const selected = value !== undefined ? value : internalValue;

  const handlePress = key => {
    if (key === selected) return;
    if (value === undefined) {
      setInternalValue(key);
    }
    onChange(key);
  };

  return (
    <View style={styles.grid}>
      {CALENDAR_VIEW_OPTIONS.map(option => {
        const isActive = option.key === selected;
        return (
          <TouchableOpacity
            key={option.key}
            style={[styles.button, isActive && styles.buttonActive]}
            onPress={() => handlePress(option.key)}
            activeOpacity={0.75}
          >
            <CalendarIcon size={16} color={isActive ? SALON_COLORS.settingsAccent : SALON_COLORS.textPrimary} />
            <Text style={[styles.label, isActive && styles.labelActive]} numberOfLines={1}>
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  button: {
    width: '48.5%',
    height: 48,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: SALON_COLORS.border,
    backgroundColor: SALON_COLORS.background,
  },
  buttonActive: {
    borderColor: SALON_COLORS.settingsAccent,
    backgroundColor: SALON_COLORS.settingsAccentSoft,
  },
  label: {
    marginLeft: 8,
    fontSize: 15,
    fontFamily: FONTS.semiBold,
    color: SALON_COLORS.textPrimary,
  },
  labelActive: {
    color: SALON_COLORS.settingsAccent,
  },
});

export default CalendarViewSwitcher;
