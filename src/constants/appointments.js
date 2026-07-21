/**
 * Dummy schedule data for DayCalendarView, keyed by date so the
 * component can do `appointmentsByDate[selectedDate] || []` directly.
 *
 * Appointment shape:
 *   { id, title, subtitle?, date, startHour, duration, type, color, session?, notification? }
 *
 * `type` drives which AppointmentCard layout renders:
 *   - 'service' | 'walkin' | 'note' — standard card (left color bar,
 *     title, optional subtitle/session/notification dot).
 *   - 'break'      — solid centered card, e.g. "☕ Lunch Break".
 *   - 'processing' — dashed-outline placeholder, e.g. "⏳ Processing time".
 *
 * `color` is a palette key into APPOINTMENT_COLORS ('blue' | 'pink' |
 * 'orange' | 'gray').
 *
 * 2026-03-03 (Tuesday) reproduces designs/day-calendar.png exactly; the
 * other six dates in the week strip carry a lighter sample schedule so
 * date selection visibly changes the timeline.
 */
const appointmentsByDate = {
  '2026-03-03': [
    { id: '1', title: 'Walk-in', subtitle: 'Root tint', date: '2026-03-03', startHour: 7.5, duration: 1, type: 'walkin', color: 'pink' },
    { id: '2', title: 'Sarah Johnson', subtitle: 'Cut & Style', date: '2026-03-03', startHour: 9, duration: 1, type: 'service', color: 'gray' },
    { id: '3', title: 'Lunch Break', date: '2026-03-03', startHour: 10, duration: 1, type: 'break', color: 'orange' },
    { id: '4', title: 'Jessica Brown', subtitle: 'Colour · application', date: '2026-03-03', startHour: 11, duration: 1, type: 'service', color: 'blue' },
    { id: '5', title: 'Processing time', date: '2026-03-03', startHour: 12, duration: 0.75, type: 'processing', color: 'gray' },
    { id: '6', title: 'Jessica Brown', subtitle: 'Colour · toner & finish', date: '2026-03-03', startHour: 13, duration: 1, type: 'service', color: 'blue' },
    { id: '7', title: 'Lisa Anderson', subtitle: 'Blow Dry & Style', date: '2026-03-03', startHour: 14, duration: 0.75, type: 'service', color: 'blue' },
    { id: '8', title: 'NR', date: '2026-03-03', startHour: 14.75, duration: 0.25, type: 'note', color: 'blue', notification: true },
    { id: '9', title: 'Emily Davis', subtitle: 'Cut & Colour', session: 'Session 2/4', date: '2026-03-03', startHour: 15, duration: 2, type: 'service', color: 'pink' },
  ],

  '2026-03-04': [
    { id: '10', title: 'Amy Clarke', subtitle: 'Full Head Highlights', date: '2026-03-04', startHour: 9, duration: 1.5, type: 'service', color: 'blue' },
    { id: '11', title: 'Lunch Break', date: '2026-03-04', startHour: 12, duration: 1, type: 'break', color: 'orange' },
    { id: '12', title: 'Ellie Turner', subtitle: 'Cut & Style', date: '2026-03-04', startHour: 13.5, duration: 1, type: 'service', color: 'pink' },
  ],

  '2026-03-05': [
    { id: '13', title: 'Isabelle Cole', subtitle: 'Balayage', date: '2026-03-05', startHour: 9, duration: 2, type: 'service', color: 'blue' },
    { id: '14', title: 'Processing time', date: '2026-03-05', startHour: 11, duration: 0.75, type: 'processing', color: 'gray' },
    { id: '15', title: 'Maya Patel', subtitle: 'Blow Dry & Style', date: '2026-03-05', startHour: 13, duration: 1, type: 'service', color: 'blue' },
  ],

  '2026-03-06': [
    { id: '16', title: 'Chloe Carter', subtitle: 'Colour · application', date: '2026-03-06', startHour: 10, duration: 3, type: 'service', color: 'blue' },
    { id: '17', title: 'Priya Nair', subtitle: 'Root Tint', date: '2026-03-06', startHour: 10, duration: 1, type: 'service', color: 'pink' },
  ],

  '2026-03-07': [
    { id: '18', title: 'Nadia Reed', subtitle: 'Cut & Style', date: '2026-03-07', startHour: 9, duration: 1.5, type: 'service', color: 'blue' },
    { id: '19', title: 'Lunch Break', date: '2026-03-07', startHour: 13, duration: 1, type: 'break', color: 'orange' },
    { id: '20', title: 'Amelia Ross', subtitle: 'Blow Dry & Style', date: '2026-03-07', startHour: 16, duration: 1, type: 'service', color: 'blue' },
  ],

  '2026-03-08': [
    { id: '21', title: 'Grace Adams', subtitle: 'Colour · application', date: '2026-03-08', startHour: 13, duration: 1.5, type: 'service', color: 'pink' },
  ],

  '2026-03-09': [
    { id: '22', title: 'Sophie Wells', subtitle: 'Cut & Style', date: '2026-03-09', startHour: 9, duration: 1, type: 'service', color: 'blue' },
    { id: '23', title: 'Walk-in', subtitle: 'Beard Trim', date: '2026-03-09', startHour: 10.5, duration: 1, type: 'walkin', color: 'orange' },
    { id: '24', title: 'Georgia Hunt', subtitle: 'Cut & Colour', session: 'Session 2/4', date: '2026-03-09', startHour: 13, duration: 2, type: 'service', color: 'pink' },
  ],
};

export default appointmentsByDate;
