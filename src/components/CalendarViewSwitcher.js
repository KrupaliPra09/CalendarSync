/**
 * Segmented control for switching between Month / Week / Day views.
 */
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import COLORS from '../constants/colors';

export const VIEW_MODES = ['Day', 'Week', 'Month', 'Year'];

const CalendarViewSwitcher = ({ value, onChange }) => (
  <View style={styles.wrapper}>
    {VIEW_MODES.map((mode) => {
      const active = value === mode;
      return (
        <TouchableOpacity
          key={mode}
          activeOpacity={0.7}
          onPress={() => onChange(mode)}
          style={[styles.tab, active && styles.activeTab]}
        >
          <Text style={[styles.label, active && styles.activeLabel]}>
            {mode}
          </Text>
        </TouchableOpacity>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    backgroundColor: '#F0F3F9',
    borderRadius: 25,
    padding: 4,
    marginHorizontal: 16,
    marginVertical: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: '#C2E7FF',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#444746',
  },
  activeLabel: {
    color: '#001D35',
    fontWeight: '700',
  },
});

export default CalendarViewSwitcher;
