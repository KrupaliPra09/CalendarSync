/**
 * AppointmentCard — a single timeline entry. Sizing/position (top/height/
 * left/right) is supplied entirely by the parent via `style`, so this
 * component stays a dumb, reusable renderer driven by `event.type`:
 *
 *  - 'break'      — solid accent-colored block, icon + bold colored label,
 *                   centered, no side bar (e.g. "☕ Lunch Break").
 *  - 'processing' — dashed-outline placeholder, icon + gray label,
 *                   centered (e.g. "⏳ Processing time").
 *  - anything else ('service' | 'walkin' | 'note') — the standard card:
 *                   pastel fill + rounded color bar on the left, bold
 *                   title, optional gray subtitle, optional session line
 *                   (e.g. "📦 Session 2/4"), optional trailing red
 *                   notification dot.
 */
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { APPOINTMENT_COLORS } from '../constants/salonTheme';
import SALON_COLORS from '../constants/salonTheme';

const BreakCard = ({ event, style, onPress }) => {
  const palette = APPOINTMENT_COLORS[event.color] || APPOINTMENT_COLORS.orange;
  return (
    <TouchableOpacity
      style={[styles.card, styles.centeredCard, { backgroundColor: palette.background }, style]}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <Text style={[styles.centeredText, { color: palette.border }]}>
        <Text style={styles.centeredIcon}>☕ </Text>
        {event.title}
      </Text>
    </TouchableOpacity>
  );
};

const ProcessingCard = ({ event, style, onPress }) => (
  <TouchableOpacity
    style={[styles.card, styles.centeredCard, styles.processingCard, style]}
    activeOpacity={0.8}
    onPress={onPress}
  >
    <Text style={styles.processingText}>
      <Text style={styles.centeredIcon}>⏳ </Text>
      {event.title}
    </Text>
  </TouchableOpacity>
);

const StandardCard = ({ event, style, onPress }) => {
  const palette = APPOINTMENT_COLORS[event.color] || APPOINTMENT_COLORS.blue;

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: palette.background }, style]}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <View style={[styles.bar, { backgroundColor: palette.border }]} />

      <View style={styles.textBlock}>
        <Text style={styles.title} numberOfLines={1}>
          {event.title}
        </Text>
        {!!event.subtitle && (
          <Text style={styles.subtitle} numberOfLines={1}>
            {event.subtitle}
          </Text>
        )}
        {!!event.badge && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{event.badge}</Text>
          </View>
        )}
        {!!event.session && (
          <Text style={styles.session} numberOfLines={1}>
            📦 {event.session}
          </Text>
        )}
      </View>

      {event.notification && <View style={styles.notificationDot} />}
    </TouchableOpacity>
  );
};

const AppointmentCard = ({ event, style, onPress = () => {} }) => {
  const handlePress = () => onPress(event);

  if (event.type === 'break') return <BreakCard event={event} style={style} onPress={handlePress} />;
  if (event.type === 'processing') return <ProcessingCard event={event} style={style} onPress={handlePress} />;
  return <StandardCard event={event} style={style} onPress={handlePress} />;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 10,
    overflow: 'hidden',
  },

  // A separate absolutely-positioned view rather than borderLeftWidth, so
  // its ends can be rounded like the reference design.
  bar: {
    position: 'absolute',
    left: 8,
    top: 10,
    bottom: 10,
    width: 3,
    borderRadius: 2,
  },

  textBlock: {
    paddingLeft: 22,
    paddingRight: 14,
    paddingVertical: 12,
    justifyContent: 'center',
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  subtitle: {
    fontSize: 13.5,
    fontWeight: '400',
    color: '#6E6B64',
    marginTop: 2,
  },
  session: {
    fontSize: 12.5,
    color: SALON_COLORS.textSecondary,
    marginTop: 4,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: SALON_COLORS.background,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 4,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: SALON_COLORS.textSecondary,
  },

  notificationDot: {
    position: 'absolute',
    right: 10,
    top: '50%',
    marginTop: -4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: SALON_COLORS.notificationDot,
  },

  centeredCard: {
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  centeredText: {
    fontSize: 16,
    fontWeight: '700',
  },
  centeredIcon: {
    fontSize: 14,
  },

  processingCard: {
    backgroundColor: SALON_COLORS.background,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#D9D5CC',
  },
  processingText: {
    fontSize: 14.5,
    fontWeight: '600',
    color: SALON_COLORS.textSecondary,
  },
});

export default AppointmentCard;
