/**
 * MiniMonthCalendar — "Jump to date" card: month nav row, weekday header,
 * and a static date grid with booking-density dots (see
 * CALENDAR_STATUS_COLORS). Per the task spec this recreates the design's
 * exact March 2026 snapshot — day cells and the prev/next month chevrons
 * are display-only, with no date-click or month-navigation behavior wired.
 */
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import SALON_COLORS, { CALENDAR_STATUS_COLORS } from '../constants/salonTheme';
import FONTS from '../constants/fonts';
import { JUMP_TO_DATE } from '../constants/calendarSettings';

const CELL_SIZE = 34;

const MiniMonthCalendar = ({
  monthLabel = JUMP_TO_DATE.monthLabel,
  weekdayLabels = JUMP_TO_DATE.weekdayLabels,
  weeks = JUMP_TO_DATE.weeks,
  todayLabel = JUMP_TO_DATE.todayLabel,
}) => (
  <View>
    <View style={styles.navRow}>
      <Text style={styles.chevron}>‹</Text>
      <Text style={styles.monthLabel}>{monthLabel}</Text>
      <Text style={styles.chevron}>›</Text>
    </View>

    <View style={styles.weekdayRow}>
      {weekdayLabels.map((label, index) => (
        <Text key={`${label}-${index}`} style={styles.weekdayLabel}>
          {label}
        </Text>
      ))}
    </View>

    {weeks.map((week, weekIndex) => (
      <View key={weekIndex} style={styles.weekRow}>
        {week.map((cell, cellIndex) => (
          <View key={cellIndex} style={styles.dayCell}>
            {cell.day !== null && (
              <View style={styles.dayCellInner}>
                <View
                  style={[
                    styles.dayCircle,
                    cell.isSelected && styles.dayCircleSelected,
                    cell.isToday && styles.dayCircleToday,
                  ]}
                >
                  <Text style={[styles.dayNumber, cell.isSelected && styles.dayNumberSelected]}>{cell.day}</Text>
                </View>
                <View
                  style={[
                    styles.dot,
                    cell.isSelected && styles.dotOverlap,
                    { backgroundColor: cell.status ? CALENDAR_STATUS_COLORS[cell.status] : 'transparent' },
                  ]}
                />
              </View>
            )}
          </View>
        ))}
      </View>
    ))}

    <Text style={styles.todayLabel}>{todayLabel}</Text>
  </View>
);

const styles = StyleSheet.create({
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chevron: {
    fontSize: 18,
    color: SALON_COLORS.textPrimary,
    width: 24,
    textAlign: 'center',
  },
  monthLabel: {
    fontSize: 17,
    fontFamily: FONTS.bold,
    color: SALON_COLORS.textPrimary,
  },
  weekdayRow: {
    flexDirection: 'row',
    marginTop: 18,
    marginBottom: 8,
  },
  weekdayLabel: {
    flex: 1,
    textAlign: 'center',
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: SALON_COLORS.textSecondary,
  },
  weekRow: {
    flexDirection: 'row',
  },
  dayCell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 5,
  },
  dayCellInner: {
    alignItems: 'center',
  },
  dayCircle: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    borderRadius: CELL_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircleSelected: {
    backgroundColor: SALON_COLORS.settingsAccent,
  },
  dayCircleToday: {
    borderWidth: 1.5,
    borderColor: SALON_COLORS.border,
  },
  dayNumber: {
    fontSize: 16,
    fontFamily: FONTS.regular,
    color: SALON_COLORS.textPrimary,
  },
  dayNumberSelected: {
    color: SALON_COLORS.background,
    fontFamily: FONTS.bold,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 4,
  },
  dotOverlap: {
    marginTop: -4,
  },
  todayLabel: {
    marginTop: 16,
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: SALON_COLORS.textSecondary,
    textAlign: 'center',
  },
});

export default MiniMonthCalendar;
