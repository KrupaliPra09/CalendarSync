/**
 * Thin wrapper around react-native-calendar-events.
 * Keeps the rest of the app insulated from the library's API.
 */
import RNCalendarEvents from 'react-native-calendar-events';
import { ensureCalendarPermission } from '../utils/permissions';

/**
 * Fetch events from the device calendar between [start, end].
 * Falls back to an empty array when permission is denied so the
 * UI can keep functioning with locally-stored events.
 */
export const fetchDeviceEvents = async (startDate, endDate) => {
  const granted = await ensureCalendarPermission();
  if (!granted) return [];

  try {
    const events = await RNCalendarEvents.fetchAllEvents(
      startDate.toISOString(),
      endDate.toISOString(),
    );
    return events.map(normaliseDeviceEvent);
  } catch (err) {
    console.warn('[calendarService] fetchAllEvents failed', err);
    return [];
  }
};

/**
 * Save an event to the device calendar (insert or update when `id` is supplied).
 * Returns the device event id, or null on failure.
 */
export const saveDeviceEvent = async (event) => {
  const granted = await ensureCalendarPermission();
  if (!granted) return null;

  try {
    const details = {
      startDate: new Date(event.startDate).toISOString(),
      endDate: new Date(event.endDate).toISOString(),
      notes: event.description || '',
      description: event.description || '',
      location: event.location || '',
    };
    if (event.deviceId) details.id = event.deviceId;

    return await RNCalendarEvents.saveEvent(event.title, details);
  } catch (err) {
    console.warn('[calendarService] saveEvent failed', err);
    return null;
  }
};

/** Remove an event from the device calendar. Returns true on success. */
export const removeDeviceEvent = async (deviceId) => {
  if (!deviceId) return false;
  const granted = await ensureCalendarPermission();
  if (!granted) return false;

  try {
    await RNCalendarEvents.removeEvent(deviceId);
    return true;
  } catch (err) {
    console.warn('[calendarService] removeEvent failed', err);
    return false;
  }
};

/** Map a device event into the shape the app uses internally. */
const normaliseDeviceEvent = (e) => ({
  id: `device-${e.id}`,
  deviceId: e.id,
  title: e.title || '(Untitled)',
  description: e.notes || e.description || '',
  location: e.location || '',
  startDate: e.startDate,
  endDate: e.endDate,
  color: '#0EA5E9',
  source: 'device',
});
