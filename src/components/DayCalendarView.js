/**
 * DayCalendarView — the day-calendar.png experience, rendered by
 * CalendarSettingsScreen for viewMode === 'day'. Chrome (header, My
 * Day/Calendar/Team switcher, bottom tab bar) comes from
 * ScheduleScreenChrome, shared with ThreeDayCalendarView and
 * WeekCalendarView; this component supplies the single-day-specific body
 * (date navigator, date strip, hourly timeline).
 *
 * Self-contained: owns its own `selectedDate` state, so it can be dropped
 * in anywhere without a parent needing to manage it.
 */
import React, { useMemo, useState } from 'react';

import ScheduleScreenChrome from './ScheduleScreenChrome';
import DateNavigator from './DateNavigator';
import DateSelector from './DateSelector';
import TimelineGrid from './TimelineGrid';

import { HOURS, HOUR_HEIGHT, TIME_COLUMN_WIDTH, WEEK_DATES, DEFAULT_SELECTED_DATE } from '../constants/salonCalendar';
import appointmentsByDate from '../constants/appointments';
import { addDays, getFullDateLabel, getWeekdayShort, getDayNumber } from '../utils/dateUtils';

const DayCalendarView = () => {
  const [selectedDate, setSelectedDate] = useState(DEFAULT_SELECTED_DATE);

  const appointments = useMemo(() => appointmentsByDate[selectedDate] || [], [selectedDate]);

  const dayHeader = useMemo(
    () => ({ weekday: getWeekdayShort(selectedDate), day: getDayNumber(selectedDate) }),
    [selectedDate],
  );

  const handlePrevDate = () => setSelectedDate(current => addDays(current, -1));
  const handleNextDate = () => setSelectedDate(current => addDays(current, 1));

  const handleEventPress = event => {
    // Hook up navigation to an appointment-details screen here.
    console.log('Appointment pressed:', event.id, event.title);
  };

  return (
    <ScheduleScreenChrome>
      <DateNavigator label={getFullDateLabel(selectedDate)} onPrev={handlePrevDate} onNext={handleNextDate} />

      <DateSelector dates={WEEK_DATES} selectedDate={selectedDate} onSelectDate={setSelectedDate} />

      <TimelineGrid
        hours={HOURS}
        hourHeight={HOUR_HEIGHT}
        timeColumnWidth={TIME_COLUMN_WIDTH}
        day={dayHeader}
        appointments={appointments}
        onEventPress={handleEventPress}
      />
    </ScheduleScreenChrome>
  );
};

export default DayCalendarView;
