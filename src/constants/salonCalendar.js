/**
 * Layout constants + static week data for DayCalendarView, tuned to
 * match designs/day-calendar.png. Appointment cards in the day view carry
 * full title/subtitle/meta text, so rows need far more room than a
 * week-grid's initials-only chips would — HOUR_HEIGHT reflects that.
 */

// Pixel height of one hour row. Every vertical position in the grid
// (hour lines, appointment tops/heights) derives from this.
export const HOUR_HEIGHT = 60;

// Width of the left "00:00, 01:00, ..." gutter.
export const TIME_COLUMN_WIDTH = 58;

// 24 hourly rows, 00:00 through 23:00.
export const HOURS = Array.from({ length: 24 }, (_, i) => i);

// Salon opening hours. Rows outside this range render with a tinted
// background and an "OUT OF HOURS" label, per the design.
export const BUSINESS_HOURS_START = 7; // 07:00
export const BUSINESS_HOURS_END = 18; // 18:00

export const VIEW_SWITCHER_OPTIONS = ['My Day', 'Calendar', 'Team'];

// The 7 dates shown in the DateSelector strip. `date` is the key
// appointmentsByDate and selectedDate are keyed on.
export const WEEK_DATES = [
  { date: '2026-03-03', weekday: 'Tue', day: 3 },
  { date: '2026-03-04', weekday: 'Wed', day: 4 },
  { date: '2026-03-05', weekday: 'Thu', day: 5 },
  { date: '2026-03-06', weekday: 'Fri', day: 6 },
  { date: '2026-03-07', weekday: 'Sat', day: 7 },
  { date: '2026-03-08', weekday: 'Sun', day: 8 },
  { date: '2026-03-09', weekday: 'Mon', day: 9 },
];

export const DEFAULT_SELECTED_DATE = '2026-03-06';
