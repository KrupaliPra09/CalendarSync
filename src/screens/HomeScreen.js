/**
 * HomeScreen — calendar view with marked dates and a list
 * of events for the currently selected day.
 */
import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../constants/colors';
import STRINGS from '../constants/strings';
import { useEvents } from '../services/EventsContext';
import {
  formatDate,
  formatMonthYear,
  groupByDate,
  toDateKey,
} from '../utils/dateUtils';
import EventCard from '../components/EventCard';
import EmptyState from '../components/EmptyState';
import FloatingActionButton from '../components/FloatingActionButton';
import ScreenHeader from '../components/ScreenHeader';
import CalendarViewSwitcher, { VIEW_MODES } from '../components/CalendarViewSwitcher';
import MonthView from '../components/MonthView';
import DayTimeline from '../components/DayTimeline';
import YearView from '../components/YearView';
import FullWeekView from '../components/FullWeekView';

const HomeScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { events, updateEvent, syncFromDevice, syncing } = useEvents();
  const [selectedDate, setSelectedDate] = useState(toDateKey(new Date()));
  const [viewMode, setViewMode] = useState('Month');
  const [currentMonthKey, setCurrentMonthKey] = useState(toDateKey(new Date()));

  const eventsByDate = useMemo(() => groupByDate(events), [events]);
  const eventsForDay = useMemo(() => eventsByDate[selectedDate] || [], [eventsByDate, selectedDate]);

  const handleEventPress = useCallback((event) => {
    navigation.navigate('EventDetails', { eventId: event.id });
  }, [navigation]);

  const renderCalendarView = () => {
    switch (viewMode) {
      case 'Year':
        return (
          <YearView
            selectedDate={selectedDate}
            onMonthSelect={(date) => {
              setSelectedDate(date);
              setCurrentMonthKey(date);
              setViewMode('Month');
            }}
          />
        );
      case 'Month':
        return (
          <MonthView
            eventsByDate={eventsByDate}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            onMonthChange={setCurrentMonthKey}
            onEventUpdate={updateEvent}
          />
        );
      case 'Week':
        return (
          <FullWeekView
            eventsByDate={eventsByDate}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            onEventPress={handleEventPress}
            onEventUpdate={updateEvent}
          />
        );
      case 'Day':
        return (
          <DayTimeline
            events={eventsForDay}
            onEventPress={handleEventPress}
            onEventUpdate={updateEvent}
          />
        );
      default:
        return null;
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScreenHeader
        title={formatMonthYear(currentMonthKey)}
        onMenuPress={() => {}}
        onSearchPress={() => {}}
        onTodayPress={() => {
          const today = toDateKey(new Date());
          setSelectedDate(today);
          setCurrentMonthKey(today);
        }}
        onProfilePress={() => {}}
      />

      <CalendarViewSwitcher value={viewMode} onChange={setViewMode} />

      <View style={styles.contentArea}>
        {renderCalendarView()}
      </View>

      {viewMode === 'Day' && (
        <>
          <View style={styles.listHeaderRow}>
            <Text style={styles.listHeader}>Agenda</Text>
            <Text style={styles.listCount}>{eventsForDay.length}</Text>
          </View>

          <FlatList
            data={eventsForDay}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <EventCard
                event={item}
                onPress={() => handleEventPress(item)}
              />
            )}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <EmptyState
                title={STRINGS.empty.noEventsForDay}
                hint={STRINGS.empty.noEventsHint}
              />
            }
          />
        </>
      )}

      <FloatingActionButton
        onPress={() =>
          navigation.navigate('AddEvent', { initialDate: selectedDate })
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  contentArea: {
    flex: 1,
  },
  listHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  listHeader: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  listCount: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 10,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
    flexGrow: 1,
  },
  syncBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  syncText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});

export default HomeScreen;
