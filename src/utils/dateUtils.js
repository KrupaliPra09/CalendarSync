/**
 * Date helpers for DayCalendarView. Dates are passed around as plain
 * 'YYYY-MM-DD' keys (matching appointmentsByDate's keys) rather than Date
 * objects, so state stays serializable and easy to compare/log.
 *
 * parseDateKey builds the Date via the (year, month, day) constructor
 * instead of `new Date('YYYY-MM-DD')` — the string form parses as UTC
 * midnight, which shifts to the previous day in negative-UTC timezones.
 */
const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WEEKDAY_FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTH_FULL = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Shifts a date key by `delta` days (negative to go backward). */
export function addDays(dateKey, delta) {
  const date = parseDateKey(dateKey);
  date.setDate(date.getDate() + delta);
  return formatDateKey(date);
}

export function getWeekdayShort(dateKey) {
  return WEEKDAY_SHORT[parseDateKey(dateKey).getDay()];
}

export function getDayNumber(dateKey) {
  return parseDateKey(dateKey).getDate();
}

/** e.g. "Tuesday 3 March" — the DateNavigator's title format. */
export function getFullDateLabel(dateKey) {
  const date = parseDateKey(dateKey);
  return `${WEEKDAY_FULL[date.getDay()]} ${date.getDate()} ${MONTH_FULL[date.getMonth()]}`;
}
