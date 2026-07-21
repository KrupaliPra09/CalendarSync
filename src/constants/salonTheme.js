/**
 * Shared color tokens for the salon screens, so every component
 * (header, timeline, settings sheet) pulls from one palette instead of
 * scattering hex literals across files.
 */
const SALON_COLORS = {
  background: '#FFFFFF',
  border: '#EFEDE7',

  outOfHoursBackground: '#F8F6F1',
  outOfHoursText: '#B8B4AC',

  textPrimary: '#1F1F1F',
  textSecondary: '#8C8880',
  textMuted: '#ADA9A0',

  segmentTrack: '#F0EEEB',
  avatarBackground: '#1A1A1A',
  notificationDot: '#E53935',

  // Calendar Settings sheet (designs/cal-setting.png) — sampled directly
  // from the mock.
  sheetBackground: '#FAF8F5',
  settingsAccent: '#FF6641',
  settingsAccentSoft: '#FFEFE9',
  backdropDim: 'rgba(20, 16, 12, 0.38)',
};

export default SALON_COLORS;

/**
 * Booking-density dot colors used by the "Jump to date" mini calendar on
 * the Calendar Settings sheet — keyed to match MiniMonthCalendar's
 * `status` field and CalendarLegend's entries 1:1.
 */
export const CALENDAR_STATUS_COLORS = {
  open: '#158033',
  fillingUp: '#EA580C',
  fullyBooked: '#EF4444',
};

/**
 * Appointment-card colors, keyed by the `color` field on each appointment
 * record. Exact values as specified for DayCalendarView.
 */
export const APPOINTMENT_COLORS = {
  blue: { background: '#E6F5FD', border: '#46C3FF' },
  pink: { background: '#F8E4F0', border: '#FF5EBB' },
  orange: { background: '#FFF1EB', border: '#FF6B42' },
  gray: { background: '#F4F4F4', border: '#BDBDBD' },
};
