/**
 * DateSelector — reusable horizontal date strip (Tue 3, Wed 4, ... Mon 9).
 * Tapping a date updates the parent's selectedDate, which drives the
 * timeline's appointment data and the DateNavigator's label.
 */
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import SALON_COLORS from '../constants/salonTheme';

const DateSelector = ({ dates, selectedDate, onSelectDate = () => {} }) => {
  return (
    <ScrollView
      horizontal
      style={styles.scroll}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {dates.map(item => {
        const isActive = item.date === selectedDate;
        return (
          <TouchableOpacity
            key={item.date}
            style={[styles.item, isActive && styles.itemActive]}
            onPress={() => onSelectDate(item.date)}
            activeOpacity={0.75}
          >
            <Text style={[styles.weekday, isActive && styles.textActive]}>{item.weekday}</Text>
            <Text style={[styles.day, isActive && styles.textActive]}>{item.day}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  // Explicit height on the ScrollView itself — without it, a horizontal
  // ScrollView nested among flex siblings (TimelineGrid is flex:1) has no
  // determinate cross-axis size, so RN stretches it to fill the remaining
  // column instead of sizing to its content.
  scroll: {
    flexGrow: 0,
    height: 76,
  },
  container: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: 'center',
  },
  item: {
    width: 52,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: SALON_COLORS.segmentTrack,
  },
  itemActive: {
    backgroundColor: SALON_COLORS.textPrimary,
  },
  weekday: {
    fontSize: 12,
    fontWeight: '500',
    color: SALON_COLORS.textSecondary,
  },
  day: {
    fontSize: 16,
    fontWeight: '700',
    color: SALON_COLORS.textPrimary,
    marginTop: 2,
  },
  textActive: {
    color: '#FFFFFF',
  },
});

export default DateSelector;
