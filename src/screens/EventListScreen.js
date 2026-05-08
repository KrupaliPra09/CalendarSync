/**
 * EventListScreen — chronological list of every upcoming event.
 * Groups by date with a sticky-style date header for readability.
 */
import React, { useMemo } from 'react';
import {
  RefreshControl,
  SectionList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../constants/colors';
import STRINGS from '../constants/strings';
import { useEvents } from '../services/EventsContext';
import { formatDate, groupByDate, toDateKey } from '../utils/dateUtils';
import EventCard from '../components/EventCard';
import EmptyState from '../components/EmptyState';
import FloatingActionButton from '../components/FloatingActionButton';
import ScreenHeader from '../components/ScreenHeader';

const EventListScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { events, syncFromDevice, syncing } = useEvents();

  const sections = useMemo(() => {
    const todayKey = toDateKey(new Date());
    const grouped = groupByDate(events);
    return Object.keys(grouped)
      .filter((key) => key >= todayKey) // only upcoming + today
      .sort()
      .map((key) => ({ title: key, data: grouped[key] }));
  }, [events]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScreenHeader
        title={STRINGS.screens.eventList}
        subtitle={`${events.length} total`}
      />

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section: { title } }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>{formatDate(title)}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            onPress={() =>
              navigation.navigate('EventDetails', { eventId: item.id })
            }
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <EmptyState
            title={STRINGS.empty.noEvents}
            hint={STRINGS.empty.noEventsHint}
          />
        }
        stickySectionHeadersEnabled={false}
        refreshControl={
          <RefreshControl
            refreshing={syncing}
            onRefresh={syncFromDevice}
            tintColor={COLORS.primary}
            colors={[COLORS.primary]}
          />
        }
      />

      <FloatingActionButton
        onPress={() => navigation.navigate('AddEvent')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
    flexGrow: 1,
  },
  sectionHeader: {
    backgroundColor: 'transparent',
    paddingTop: 8,
    paddingBottom: 6,
  },
  sectionHeaderText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});

export default EventListScreen;
