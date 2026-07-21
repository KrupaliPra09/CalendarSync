/**
 * TimelineGrid — the single-day calendar body: a floating white
 * "Tue / 3" date card above the grid, the hourly time gutter, and one
 * wide day column with grid lines, out-of-hours shading, and
 * AppointmentCards.
 *
 * Positioning logic:
 *  - `top`    = event.startHour * hourHeight
 *  - `height` = event.duration  * hourHeight
 * The reference design never shows two bookings overlapping in time, so
 * each event simply gets the full column width — no side-by-side layout
 * pass is needed.
 */
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import AppointmentCard from './AppointmentCard';
import { BUSINESS_HOURS_START, BUSINESS_HOURS_END } from '../constants/salonCalendar';
import SALON_COLORS from '../constants/salonTheme';

const CARD_GAP_Y = 4;
const CARD_MARGIN_X = 12;

const isOutOfHours = hour => hour < BUSINESS_HOURS_START || hour >= BUSINESS_HOURS_END;
const formatHourLabel = hour => `${String(hour).padStart(2, '0')}:00`;

const TimelineGrid = ({ hours, hourHeight, timeColumnWidth, day, appointments, onEventPress }) => {
  const columnHeight = hours.length * hourHeight;

  return (
    <View style={styles.container}>
      {/* Floating date card, fixed above the scroll area, aligned to the
          day column (the gutter above it stays empty/transparent). */}
      <View style={styles.dayHeaderRow}>
        <View style={{ width: timeColumnWidth }} />
        <View style={styles.dayHeaderCard}>
          <Text style={styles.dayLabel}>{day.weekday}</Text>
          <Text style={styles.dayDate}>{day.day}</Text>
        </View>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} contentOffset={{ x: 0, y: 420 }}>
        <View style={styles.row}>
          <View style={[styles.timeColumn, { width: timeColumnWidth }]}>
            {hours.map(hour => (
              <View
                key={hour}
                style={[
                  styles.timeSlot,
                  { height: hourHeight },
                  isOutOfHours(hour) && styles.outOfHoursSlot,
                ]}
              >
                <Text style={[styles.timeLabel, isOutOfHours(hour) && styles.timeLabelMuted]}>
                  {formatHourLabel(hour)}
                </Text>
              </View>
            ))}
          </View>

          <View style={[styles.dayColumn, { height: columnHeight }]}>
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

            <Text style={[styles.outOfHoursLabel, styles.outOfHoursLabelTop]}>OUT OF HOURS</Text>
            <Text
              style={[
                styles.outOfHoursLabel,
                { top: BUSINESS_HOURS_END * hourHeight + 8 },
              ]}
            >
              OUT OF HOURS
            </Text>

            {appointments.map(event => (
              <AppointmentCard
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
  dayHeaderRow: {
    flexDirection: 'row',
  },
  dayHeaderCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: SALON_COLORS.background,
    paddingTop: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: SALON_COLORS.border,
  },
  dayLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: SALON_COLORS.textSecondary,
  },
  dayDate: {
    fontSize: 21,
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
    paddingRight: 8,
  },
  outOfHoursSlot: {
    backgroundColor: SALON_COLORS.outOfHoursBackground,
  },
  timeLabel: {
    fontSize: 12,
    color: SALON_COLORS.textSecondary,
    fontWeight: '500',
    // Nudge up so the label's vertical center lines up with the grid
    // line drawn at `top: hour * hourHeight`, instead of sitting below it.
    marginTop: -7,
  },
  timeLabelMuted: {
    color: SALON_COLORS.textMuted,
  },
  dayColumn: {
    flex: 1,
    position: 'relative',
    backgroundColor: SALON_COLORS.background,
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
  outOfHoursLabel: {
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
    fontSize: 10,
    fontWeight: '600',
    color: SALON_COLORS.outOfHoursText,
    letterSpacing: 0.4,
    zIndex: 2,
  },
  outOfHoursLabelTop: {
    top: 8,
  },
});

export default TimelineGrid;
