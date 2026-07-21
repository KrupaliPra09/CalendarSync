/**
 * WeekTimelineGrid — the multi-column calendar body shared by
 * ThreeDayCalendarView and WeekCalendarView, matching
 * designs/calendar-screen.png: a shared weekday/day header row, an hourly
 * time gutter, and one flex column per date with grid lines,
 * out-of-hours shading, and CompactAppointmentChips. Same positioning
 * math as TimelineGrid (top = startHour * hourHeight, height = duration *
 * hourHeight), just repeated per column instead of for a single day.
 */
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import CompactAppointmentChip from './CompactAppointmentChip';
import appointmentsByDate from '../constants/appointments';
import { BUSINESS_HOURS_START, BUSINESS_HOURS_END } from '../constants/salonCalendar';
import SALON_COLORS from '../constants/salonTheme';

const CARD_GAP_Y = 4;
const CARD_MARGIN_X = 3;

const isOutOfHours = hour => hour < BUSINESS_HOURS_START || hour >= BUSINESS_HOURS_END;
const formatHourLabel = hour => `${String(hour).padStart(2, '0')}:00`;

const WeekTimelineGrid = ({ dates, hours, hourHeight, timeColumnWidth, onEventPress }) => {
  const columnHeight = hours.length * hourHeight;

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View style={{ width: timeColumnWidth }} />
        {dates.map(item => (
          <View key={item.date} style={styles.headerCell}>
            <Text style={styles.headerWeekday}>{item.weekday}</Text>
            <Text style={styles.headerDay}>{item.day}</Text>
          </View>
        ))}
      </View>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentOffset={{ x: 0, y: 420 }}
      >
        <View style={styles.row}>
          <View style={[styles.timeColumn, { width: timeColumnWidth }]}>
            {hours.map(hour => (
              <View
                key={hour}
                style={[styles.timeSlot, { height: hourHeight }, isOutOfHours(hour) && styles.outOfHoursSlot]}
              >
                <Text style={[styles.timeLabel, isOutOfHours(hour) && styles.timeLabelMuted]}>
                  {formatHourLabel(hour)}
                </Text>
              </View>
            ))}
          </View>

          {dates.map(item => {
            const appointments = appointmentsByDate[item.date] || [];
            return (
              <View key={item.date} style={[styles.dayColumn, { height: columnHeight }]}>
                {hours.map(hour => (
                  <View
                    key={hour}
                    style={[
                      styles.hourCell,
                      { top: hour * hourHeight, height: hourHeight },
                      isOutOfHours(hour) && styles.outOfHoursCell,
                    ]}
                  />
                ))}

                {appointments.map(event => (
                  <CompactAppointmentChip
                    key={event.id}
                    event={event}
                    onPress={onEventPress}
                    style={{
                      position: 'absolute',
                      top: event.startHour * hourHeight + CARD_GAP_Y / 2,
                      height: event.duration * hourHeight - CARD_GAP_Y,
                      left: CARD_MARGIN_X,
                      right: CARD_MARGIN_X,
                    }}
                  />
                ))}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SALON_COLORS.background,
  },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: SALON_COLORS.border,
    paddingVertical: 10,
  },
  headerCell: {
    flex: 1,
    alignItems: 'center',
  },
  headerWeekday: {
    fontSize: 12,
    fontWeight: '500',
    color: SALON_COLORS.textSecondary,
  },
  headerDay: {
    fontSize: 15,
    fontWeight: '800',
    color: SALON_COLORS.textPrimary,
    marginTop: 2,
  },
  scroll: {
    flex: 1,
    backgroundColor: SALON_COLORS.background,
  },
  row: {
    flexDirection: 'row',
  },
  timeColumn: {
    backgroundColor: SALON_COLORS.background,
  },
  timeSlot: {
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingRight: 6,
  },
  outOfHoursSlot: {
    backgroundColor: SALON_COLORS.outOfHoursBackground,
  },
  timeLabel: {
    fontSize: 10.5,
    color: SALON_COLORS.textSecondary,
    fontWeight: '500',
    marginTop: -7,
  },
  timeLabelMuted: {
    color: SALON_COLORS.textMuted,
  },
  dayColumn: {
    flex: 1,
    position: 'relative',
    backgroundColor: SALON_COLORS.background,
    borderLeftWidth: 1,
    borderLeftColor: SALON_COLORS.border,
  },
  hourCell: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderTopWidth: 1,
    borderTopColor: SALON_COLORS.border,
  },
  outOfHoursCell: {
    backgroundColor: SALON_COLORS.outOfHoursBackground,
  },
});

export default WeekTimelineGrid;
