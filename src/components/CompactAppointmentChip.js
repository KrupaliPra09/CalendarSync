/**
 * CompactAppointmentChip — narrow-column appointment entry for
 * WeekTimelineGrid (3 Day / Week views), matching designs/calendar-screen.png.
 * Same three `event.type` variants and color language as AppointmentCard,
 * just condensed: no subtitle line, a leading icon in place of it, and
 * `numberOfLines={1}` + `ellipsizeMode="clip"` so long titles hard-clip to
 * fit the column instead of wrapping — matching how the reference image
 * shows names cut off mid-word in the narrower columns.
 */
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { APPOINTMENT_COLORS } from '../constants/salonTheme';
import SALON_COLORS from '../constants/salonTheme';

const BreakChip = ({ event, style, onPress }) => {
  const palette = APPOINTMENT_COLORS[event.color] || APPOINTMENT_COLORS.orange;
  return (
    <TouchableOpacity
      style={[styles.chip, styles.centeredChip, { backgroundColor: palette.background }, style]}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <Text style={[styles.centeredText, { color: palette.border }]} numberOfLines={1} ellipsizeMode="clip">
        ☕ {event.title}
      </Text>
    </TouchableOpacity>
  );
};

const ProcessingChip = ({ event, style, onPress }) => (
  <TouchableOpacity
    style={[styles.chip, styles.centeredChip, styles.processingChip, style]}
    activeOpacity={0.8}
    onPress={onPress}
  >
    <Text style={styles.processingText} numberOfLines={1} ellipsizeMode="clip">
      ⏳ {event.title}
    </Text>
  </TouchableOpacity>
);

const StandardChip = ({ event, style, onPress }) => {
  const palette = APPOINTMENT_COLORS[event.color] || APPOINTMENT_COLORS.blue;
  return (
    <TouchableOpacity
      style={[styles.chip, { backgroundColor: palette.background }, style]}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <View style={[styles.bar, { backgroundColor: palette.border }]} />
      <Text style={styles.label} numberOfLines={1} ellipsizeMode="clip">
        ✂ {event.title}
      </Text>
    </TouchableOpacity>
  );
};

const CompactAppointmentChip = ({ event, style, onPress = () => {} }) => {
  const handlePress = () => onPress(event);

  if (event.type === 'break') return <BreakChip event={event} style={style} onPress={handlePress} />;
  if (event.type === 'processing') return <ProcessingChip event={event} style={style} onPress={handlePress} />;
  return <StandardChip event={event} style={style} onPress={handlePress} />;
};

const styles = StyleSheet.create({
  chip: {
    borderRadius: 8,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  bar: {
    position: 'absolute',
    left: 4,
    top: 6,
    bottom: 6,
    width: 2,
    borderRadius: 1,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1A1A1A',
    paddingLeft: 12,
    paddingRight: 4,
  },
  centeredChip: {
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  centeredText: {
    fontSize: 11,
    fontWeight: '700',
  },
  processingChip: {
    backgroundColor: SALON_COLORS.background,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#D9D5CC',
  },
  processingText: {
    fontSize: 10,
    fontWeight: '600',
    color: SALON_COLORS.textSecondary,
  },
});

export default CompactAppointmentChip;
