/**
 * WeekStrip — horizontal 7-day picker (Sun–Sat) used by the Week view.
 * Each day shows the weekday label, the date number bubble, and up to
 * three colored dots representing events scheduled that day.
 */
import React, { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import COLORS from '../constants/colors';
import {
  WEEKDAY_LABELS,
  getWeekDays,
  isToday,
  toDateKey,
} from '../utils/dateUtils';

const MAX_DOTS = 3;

const WeekStrip = ({ selectedDate, eventsByDate, onSelectDate }) => {
  const days = useMemo(
    () => getWeekDays(new Date(selectedDate)),
    [selectedDate],
  );

  return (
    <View style={styles.row}>
      {days.map((d) => {
        const key = toDateKey(d);
        const dayEvents = eventsByDate[key] || [];
        const selected = key === selectedDate;
        const today = isToday(d);

        return (
          <TouchableOpacity
            key={key}
            activeOpacity={0.85}
            onPress={() => onSelectDate(key)}
            style={styles.cell}
          >
            <Text
              style={[
                styles.weekday,
                today && styles.todayWeekday,
                selected && styles.selectedWeekday,
              ]}
            >
              {WEEKDAY_LABELS[d.getDay()]}
            </Text>
            <View
              style={[
                styles.bubble,
                selected && styles.selectedBubble,
                !selected && today && styles.todayBubble,
              ]}
            >
              <Text
                style={[
                  styles.dateNum,
                  selected && styles.selectedDateNum,
                  !selected && today && styles.todayDateNum,
                ]}
              >
                {d.getDate()}
              </Text>
            </View>
            <View style={styles.dotRow}>
              {dayEvents.slice(0, MAX_DOTS).map((e, i) => (
                <View
                  key={`${e.id}-${i}`}
                  style={[
                    styles.dot,
                    { backgroundColor: e.color || COLORS.primary },
                  ]}
                />
              ))}
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 16,
    backgroundColor: COLORS.surface,
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 20,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  cell: {
    flex: 1,
    alignItems: 'center',
  },
  weekday: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMuted,
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  todayWeekday: { color: COLORS.primaryDark },
  selectedWeekday: { color: COLORS.primary },
  bubble: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedBubble: {
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  todayBubble: { backgroundColor: COLORS.primaryLight },
  dateNum: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  selectedDateNum: { color: '#FFFFFF' },
  todayDateNum: { color: COLORS.primaryDark },
  dotRow: {
    flexDirection: 'row',
    marginTop: 6,
    height: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginHorizontal: 1.5,
  },
});

export default WeekStrip;
