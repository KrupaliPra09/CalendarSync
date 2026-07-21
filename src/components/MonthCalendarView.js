/**
 * MonthCalendarView — the Preferences / Show on Calendar / Jump to Date
 * body of the Calendar Settings sheet (designs/cal-setting.png), rendered
 * by CalendarSettingsScreen when viewMode === 'month'. Extracted out of
 * that screen so it's a plain content block the parent can drop into its
 * own ScrollView, rather than owning scrolling/padding itself.
 */
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import SettingsCard from './SettingsCard';
import SettingsRow from './SettingsRow';
import FilterPillButton from './FilterPillButton';
import TimeFormatToggle from './TimeFormatToggle';
import ToggleSwitch from './ToggleSwitch';
import MiniMonthCalendar from './MiniMonthCalendar';
import CalendarLegend from './CalendarLegend';

import SALON_COLORS from '../constants/salonTheme';
import FONTS from '../constants/fonts';
import { SHOW_ON_CALENDAR_OPTIONS } from '../constants/calendarSettings';

const MonthCalendarView = () => (
  <>
    <Text style={[styles.sectionLabel, styles.sectionLabelSpaced]}>PREFERENCES</Text>
    <SettingsCard>
      <SettingsRow label="Filter by category">
        <FilterPillButton />
      </SettingsRow>
      <SettingsRow label="Time format" showDivider={false}>
        <TimeFormatToggle />
      </SettingsRow>
    </SettingsCard>

    <Text style={[styles.sectionLabel, styles.sectionLabelSpaced]}>SHOW ON CALENDAR</Text>
    <SettingsCard>
      {SHOW_ON_CALENDAR_OPTIONS.map((option, index) => (
        <SettingsRow key={option.key} label={option.label} showDivider={index < SHOW_ON_CALENDAR_OPTIONS.length - 1}>
          <ToggleSwitch defaultValue={option.defaultValue} />
        </SettingsRow>
      ))}
    </SettingsCard>

    <Text style={[styles.sectionLabel, styles.sectionLabelSpaced]}>JUMP TO DATE</Text>
    <SettingsCard style={styles.calendarCard}>
      <MiniMonthCalendar />
    </SettingsCard>

    <View style={styles.legendWrap}>
      <CalendarLegend />
    </View>
  </>
);

const styles = StyleSheet.create({
  sectionLabel: {
    fontSize: 12,
    fontFamily: FONTS.semiBold,
    letterSpacing: 0.6,
    color: SALON_COLORS.textSecondary,
    marginBottom: 12,
  },
  sectionLabelSpaced: {
    marginTop: 20,
  },
  calendarCard: {
    padding: 20,
  },
  legendWrap: {
    marginTop: 20,
  },
});

export default MonthCalendarView;
