/**
 * ScheduleScreenChrome — the header/switcher/bottom-tab-bar shell shared by
 * DayCalendarView, ThreeDayCalendarView, and WeekCalendarView (all three
 * match designs/day-calendar.png + calendar-screen.png's chrome exactly).
 * Extracted so that chrome lives in one place rather than being copied
 * into each view.
 *
 * Must be mounted inside a flex:1 (not ScrollView) ancestor chain — the
 * grid `children` render their own internal vertical ScrollView, which
 * needs a bounded height from flex ancestors to lay out correctly.
 */
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import CalendarHeader from './CalendarHeader';
import ViewSwitcher from './ViewSwitcher';
import BottomTabBar from './BottomTabBar';
import SALON_COLORS from '../constants/salonTheme';

const ScheduleScreenChrome = ({ children }) => {
  const insets = useSafeAreaInsets();
  const [selectedView, setSelectedView] = useState('Calendar');
  const [activeTab, setActiveTab] = useState('schedule');

  return (
    <View style={styles.container}>
      <CalendarHeader salonName="Salon Soho" title="Schedule" userInitials="SJ" hasNotification />

      <ViewSwitcher selected={selectedView} onSelect={setSelectedView} />

      <View style={styles.body}>{children}</View>

      <View style={{ paddingBottom: insets.bottom }}>
        <BottomTabBar activeTab={activeTab} onTabPress={setActiveTab} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SALON_COLORS.background,
  },
  body: {
    flex: 1,
  },
});

export default ScheduleScreenChrome;
