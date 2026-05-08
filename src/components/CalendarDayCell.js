/**
 * CalendarDayCell — custom day component for react-native-calendars.
 *
 * Renders the date number plus up to 3 colored event bars stacked
 * underneath, with a "+N" overflow chip when more events exist.
 * Highlights today (filled circle) and the selected date (primary fill).
 */
import React, { memo } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import COLORS from '../constants/colors';

const MAX_DOTS = 3;

const CalendarDayCell = ({ date, state, marking, onPress }) => {
  const events = (marking && marking.events) || [];
  const isSelected = !!(marking && marking.selected);
  const isToday = state === 'today';
  const isDisabled = state === 'disabled';

  return (
    <TouchableOpacity
      onPress={() => onPress && onPress(date)}
      activeOpacity={0.7}
      style={[
        styles.cell,
        isDisabled && styles.disabledCell
      ]}
    >
      <View style={styles.header}>
        <View style={[
          styles.bubble,
          isToday && styles.todayBubble,
          isSelected && !isToday && styles.selectedBubble
        ]}>
          <Text style={[
            styles.dateText,
            isToday && styles.todayText,
            isSelected && !isToday && styles.selectedText,
            isDisabled && styles.disabledText
          ]}>
            {date.day}
          </Text>
        </View>
      </View>

      <View style={styles.eventsContainer}>
        {events.slice(0, MAX_DOTS).map((e, i) => (
          <View
            key={`${e.id || i}`}
            style={[styles.eventLine, { backgroundColor: e.color || COLORS.primary }]}
          >
            <Text style={styles.eventText} numberOfLines={1}>
              {e.title}
            </Text>
          </View>
        ))}
        {events.length > MAX_DOTS && (
          <View style={styles.moreContainer}>
            <Text style={styles.moreText}>+{events.length - MAX_DOTS} more</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cell: {
    width: (Dimensions.get('window').width - 32) / 7,
    height: 100,
    borderWidth: 0.5,
    borderColor: COLORS.divider,
    backgroundColor: COLORS.surface,
  },
  disabledCell: {
    backgroundColor: COLORS.surfaceAlt,
  },
  header: {
    padding: 4,
    alignItems: 'center',
  },
  bubble: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  todayBubble: {
    backgroundColor: COLORS.primary,
  },
  selectedBubble: {
    backgroundColor: COLORS.primaryLight,
  },
  dateText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  todayText: {
    color: '#FFFFFF',
  },
  selectedText: {
    color: COLORS.primary,
  },
  disabledText: {
    color: COLORS.textMuted,
  },
  eventsContainer: {
    flex: 1,
    paddingHorizontal: 2,
    paddingBottom: 2,
    justifyContent: 'flex-start',
  },
  eventLine: {
    height: 18,
    borderRadius: 3,
    marginBottom: 2,
    width: '96%',
    alignSelf: 'center',
    paddingHorizontal: 4,
    justifyContent: 'center',
  },
  eventText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  moreContainer: {
    paddingLeft: 2,
  },
  moreText: {
    fontSize: 8,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
});

export default memo(CalendarDayCell);
