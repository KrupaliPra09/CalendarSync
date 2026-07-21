/**
 * WeekCalendarView — the same chrome as DayCalendarView, matching
 * designs/calendar-screen.png: all 7 dates from the week strip shown as
 * columns. The date range is fixed (like MiniMonthCalendar's month nav,
 * prev/next here are decorative) since the sample appointment data only
 * covers the one week in constants/appointments.js.
 */
import React from 'react';

import ScheduleScreenChrome from './ScheduleScreenChrome';
import DateNavigator from './DateNavigator';
import WeekTimelineGrid from './WeekTimelineGrid';

import { HOURS, HOUR_HEIGHT, TIME_COLUMN_WIDTH, WEEK_DATES } from '../constants/salonCalendar';

const firstDate = WEEK_DATES[0];
const lastDate = WEEK_DATES[WEEK_DATES.length - 1];
const RANGE_LABEL = `${firstDate.weekday} ${firstDate.day} – ${lastDate.weekday} ${lastDate.day}`;

const handleEventPress = event => {
  // Hook up navigation to an appointment-details screen here.
  console.log('Appointment pressed:', event.id, event.title);
};

const WeekCalendarView = () => (
  <ScheduleScreenChrome>
    <DateNavigator label={RANGE_LABEL} />

    <WeekTimelineGrid
      dates={WEEK_DATES}
      hours={HOURS}
      hourHeight={HOUR_HEIGHT}
      timeColumnWidth={TIME_COLUMN_WIDTH}
      onEventPress={handleEventPress}
    />
  </ScheduleScreenChrome>
);

export default WeekCalendarView;
