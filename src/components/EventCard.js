/**
 * EventCard — compact card showing a single event in the agenda/list views.
 */
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import COLORS from '../constants/colors';
import { formatTimeRange } from '../utils/dateUtils';

const EventCard = ({ event, onPress }) => {
  const accent = event.color || COLORS.primary;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={[styles.accentBar, { backgroundColor: accent }]} />
      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.title} numberOfLines={1}>
            {event.title}
          </Text>
          {event.source === 'device' && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Device</Text>
            </View>
          )}
        </View>

        <Text style={styles.time}>
          {formatTimeRange(event.startDate, event.endDate)}
        </Text>

        {event.location ? (
          <Text style={styles.meta} numberOfLines={1}>
            {event.location}
          </Text>
        ) : null}

        {event.description ? (
          <Text style={styles.description} numberOfLines={2}>
            {event.description}
          </Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: COLORS.divider,
  },
  accentBar: {
    width: 6,
  },
  body: {
    flex: 1,
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  time: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primaryDark,
    marginBottom: 6,
  },
  meta: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: COLORS.textMuted,
    lineHeight: 18,
  },
  badge: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginLeft: 8,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
});

export default EventCard;
