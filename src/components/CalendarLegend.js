/**
 * CalendarLegend — "● Open  ● Filling up  ● Fully booked" row beneath the
 * Jump to Date card, keyed off the same status colors MiniMonthCalendar
 * uses for its day dots.
 */
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import SALON_COLORS, { CALENDAR_STATUS_COLORS } from '../constants/salonTheme';
import FONTS from '../constants/fonts';
import { CALENDAR_LEGEND_ITEMS } from '../constants/calendarSettings';

const CalendarLegend = () => (
  <View style={styles.row}>
    {CALENDAR_LEGEND_ITEMS.map(item => (
      <View key={item.key} style={styles.item}>
        <View style={[styles.dot, { backgroundColor: CALENDAR_STATUS_COLORS[item.key] }]} />
        <Text style={styles.label}>{item.label}</Text>
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  label: {
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: SALON_COLORS.textSecondary,
  },
});

export default CalendarLegend;
