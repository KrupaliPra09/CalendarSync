/**
 * Static content for CalendarSettingsScreen, matching designs/cal-setting.png
 * exactly (including the "Jump to date" grid, which is a specific March 2026
 * snapshot in the mock rather than a computed live calendar).
 */

export const CALENDAR_VIEW_OPTIONS = [
  { key: 'day', label: 'Day' },
  { key: 'threeDay', label: '3 Day' },
  { key: 'week', label: 'Week' },
  { key: 'month', label: 'Month' },
];

export const SHOW_ON_CALENDAR_OPTIONS = [
  { key: 'cancelledAppointments', label: 'Cancelled appointments', defaultValue: true },
  { key: 'noShows', label: 'No-shows', defaultValue: true },
  { key: 'outstandingBalances', label: 'Outstanding balances', defaultValue: true },
];

export const CALENDAR_LEGEND_ITEMS = [
  { key: 'open', label: 'Open' },
  { key: 'fillingUp', label: 'Filling up' },
  { key: 'fullyBooked', label: 'Fully booked' },
];

const WEEKDAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

// day: null renders a blank cell (leading/trailing padding). status: null
// renders a day with no booking-density dot (e.g. today, in the mock).
const MARCH_2026_WEEKS = [
  [
    { day: null }, { day: null }, { day: null }, { day: null }, { day: null }, { day: null },
    { day: 1, status: 'fullyBooked' },
  ],
  [
    { day: 2, status: 'open' },
    { day: 3, status: 'fillingUp', isSelected: true },
    { day: 4, status: null, isToday: true },
    { day: 5, status: 'open' },
    { day: 6, status: 'open' },
    { day: 7, status: 'fullyBooked' },
    { day: 8, status: 'fillingUp' },
  ],
  [
    { day: 9, status: 'open' },
    { day: 10, status: 'open' },
    { day: 11, status: 'open' },
    { day: 12, status: 'fillingUp' },
    { day: 13, status: 'fullyBooked' },
    { day: 14, status: 'fillingUp' },
    { day: 15, status: 'fillingUp' },
  ],
  [
    { day: 16, status: 'fullyBooked' },
    { day: 17, status: 'open' },
    { day: 18, status: 'fullyBooked' },
    { day: 19, status: 'fullyBooked' },
    { day: 20, status: 'fullyBooked' },
    { day: 21, status: 'fullyBooked' },
    { day: 22, status: 'fullyBooked' },
  ],
  [
    { day: 23, status: 'open' },
    { day: 24, status: 'fullyBooked' },
    { day: 25, status: 'fullyBooked' },
    { day: 26, status: 'fullyBooked' },
    { day: 27, status: 'fullyBooked' },
    { day: 28, status: 'fillingUp' },
    { day: 29, status: 'fullyBooked' },
  ],
  [
    { day: 30, status: 'open' },
    { day: 31, status: 'fillingUp' },
    { day: null }, { day: null }, { day: null }, { day: null }, { day: null },
  ],
];

export const JUMP_TO_DATE = {
  monthLabel: 'March 2026',
  weekdayLabels: WEEKDAY_LABELS,
  weeks: MARCH_2026_WEEKS,
  todayLabel: 'Today is Wednesday 4 March',
};
