/**
 * EventDetailsScreen — read-only view of an event with edit/delete actions.
 */
import React from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../constants/colors';
import STRINGS from '../constants/strings';
import { useEvents } from '../services/EventsContext';
import { formatDate, formatTimeRange } from '../utils/dateUtils';
import AppButton from '../components/AppButton';
import ScreenHeader from '../components/ScreenHeader';

const EventDetailsScreen = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { getEventById, removeEvent } = useEvents();

  const eventId = route?.params?.eventId;
  const event = getEventById(eventId);

  if (!event) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <ScreenHeader
          title={STRINGS.screens.eventDetails}
          showBack
          onBack={() => navigation.goBack()}
        />
        <View style={styles.center}>
          <Text style={styles.muted}>This event no longer exists.</Text>
        </View>
      </View>
    );
  }

  const accent = event.color || COLORS.primary;

  const handleDelete = () => {
    Alert.alert(
      STRINGS.alerts.deleteTitle,
      STRINGS.alerts.deleteBody,
      [
        { text: STRINGS.buttons.cancel, style: 'cancel' },
        {
          text: STRINGS.buttons.delete,
          style: 'destructive',
          onPress: () => {
            removeEvent(eventId);
            navigation.goBack();
          },
        },
      ],
      { cancelable: true },
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScreenHeader
        title={STRINGS.screens.eventDetails}
        showBack
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.colorChip, { backgroundColor: accent }]} />
        <Text style={styles.title}>{event.title}</Text>

        <View style={styles.metaBlock}>
          <Text style={styles.metaLabel}>When</Text>
          <Text style={styles.metaValue}>{formatDate(event.startDate)}</Text>
          <Text style={styles.metaValue}>
            {formatTimeRange(event.startDate, event.endDate)}
          </Text>
        </View>

        {event.location ? (
          <View style={styles.metaBlock}>
            <Text style={styles.metaLabel}>Location</Text>
            <Text style={styles.metaValue}>{event.location}</Text>
          </View>
        ) : null}

        {event.description ? (
          <View style={styles.metaBlock}>
            <Text style={styles.metaLabel}>Notes</Text>
            <Text style={styles.metaValue}>{event.description}</Text>
          </View>
        ) : null}

        <View style={styles.actions}>
          <AppButton
            label="Edit event"
            onPress={() =>
              navigation.navigate('EditEvent', { eventId: event.id })
            }
          />
          <AppButton
            label={STRINGS.buttons.delete}
            variant="danger"
            onPress={handleDelete}
            style={styles.deleteBtn}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  colorChip: {
    width: 40,
    height: 6,
    borderRadius: 3,
    marginBottom: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  metaBlock: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  metaLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  metaValue: {
    fontSize: 15,
    color: COLORS.textPrimary,
    lineHeight: 22,
  },
  actions: {
    marginTop: 20,
  },
  deleteBtn: {
    marginTop: 12,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  muted: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
});

export default EventDetailsScreen;
