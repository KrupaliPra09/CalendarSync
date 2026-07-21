/**
 * CalendarSettingsScreen — the app's single screen. Its chrome (dimmed
 * header peek, "Calendar Settings" title, CALENDAR VIEW switcher) matches
 * designs/cal-setting.png and stays fixed; the body below it swaps by
 * `viewMode` via plain conditional rendering — no navigation involved:
 *
 *   month    -> MonthCalendarView (the Settings body: Preferences, Show on
 *               Calendar, Jump to Date, Legend)
 *   day      -> DayCalendarView (single-day timeline, designs/day-calendar.png)
 *   threeDay -> ThreeDayCalendarView (3-column grid, designs/calendar-screen.png)
 *   week     -> WeekCalendarView (7-column grid, designs/calendar-screen.png)
 *
 * Close (✕) defaults to navigation.goBack() (the `navigation` prop
 * react-navigation injects when this is rendered as a Stack.Screen) but
 * accepts an explicit `onClose` override so it still works standalone/in
 * tests; on the single-screen stack this is currently on, goBack() is a
 * harmless no-op since there's nothing to go back to.
 */
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import CalendarHeader from '../components/CalendarHeader';
import CalendarViewSwitcher from '../components/CalendarViewSwitcher';
import MonthCalendarView from '../components/MonthCalendarView';
import DayCalendarView from '../components/DayCalendarView';
import ThreeDayCalendarView from '../components/ThreeDayCalendarView';
import WeekCalendarView from '../components/WeekCalendarView';

import SALON_COLORS from '../constants/salonTheme';
import FONTS from '../constants/fonts';

const CalendarSettingsScreen = ({ navigation, onClose }) => {
  const insets = useSafeAreaInsets();
  const [viewMode, setViewMode] = useState('month');
  const handleClose = onClose || (() => navigation?.goBack());

  return (
    <View style={styles.screen}>
      <View style={[styles.backdrop, { paddingTop: insets.top }]}>
        <CalendarHeader salonName="Salon Soho" title="Schedule" userInitials="SJ" hasNotification />
        <View style={styles.backdropDim} pointerEvents="none" />
      </View>

      <View style={styles.sheet}>
        <View style={styles.handle} />

        <View style={styles.chrome}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Calendar Settings</Text>
            <TouchableOpacity style={styles.closeButton} onPress={handleClose} activeOpacity={0.7}>
              <Text style={styles.closeIcon}>✕</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionLabel}>CALENDAR VIEW</Text>
          <CalendarViewSwitcher value={viewMode} onChange={setViewMode} />
          <Text style={styles.caption}>Pinch or ⌘-scroll to zoom the day grid</Text>
        </View>

        <View style={styles.body}>
          {viewMode === 'month' && (
            <ScrollView
              contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 24 }]}
              showsVerticalScrollIndicator={false}
            >
              <MonthCalendarView />
            </ScrollView>
          )}

          {viewMode === 'day' && <DayCalendarView />}
          {viewMode === 'threeDay' && <ThreeDayCalendarView />}
          {viewMode === 'week' && <WeekCalendarView />}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: SALON_COLORS.background,
  },
  backdrop: {
    height: 90,
    overflow: 'hidden',
  },
  backdropDim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: SALON_COLORS.backdropDim,
  },
  sheet: {
    flex: 1,
    backgroundColor: SALON_COLORS.sheetBackground,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 10,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: SALON_COLORS.border,
    marginBottom: 18,
  },
  chrome: {
    paddingHorizontal: 24,
  },
  body: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontFamily: FONTS.bold,
    color: SALON_COLORS.textPrimary,
  },
  closeButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: {
    fontSize: 18,
    color: SALON_COLORS.textPrimary,
  },
  sectionLabel: {
    fontSize: 12,
    fontFamily: FONTS.semiBold,
    letterSpacing: 0.6,
    color: SALON_COLORS.textSecondary,
    marginBottom: 12,
  },
  caption: {
    fontSize: 13,
    color: SALON_COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 14,
  },
});

export default CalendarSettingsScreen;
