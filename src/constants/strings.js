/**
 * Centralised UI strings — keeps copy consistent and i18n-ready.
 */
const STRINGS = {
  appName: 'Calendar Sync',
  tabs: {
    calendar: 'Calendar',
    events: 'Events',
  },
  screens: {
    home: 'My Calendar',
    eventList: 'Upcoming Events',
    addEvent: 'New Event',
    editEvent: 'Edit Event',
    eventDetails: 'Event Details',
  },
  labels: {
    title: 'Title',
    date: 'Date',
    startTime: 'Start time',
    endTime: 'End time',
    description: 'Description',
    location: 'Location',
  },
  placeholders: {
    title: 'Meeting with team',
    description: 'Add notes or agenda...',
    location: 'Office, Zoom link, ...',
  },
  buttons: {
    save: 'Save event',
    update: 'Update event',
    delete: 'Delete event',
    cancel: 'Cancel',
    add: 'Add event',
    syncDevice: 'Sync from device',
  },
  empty: {
    noEvents: 'No events yet',
    noEventsHint: 'Tap + to schedule your first event',
    noEventsForDay: 'Nothing scheduled for this day',
  },
  alerts: {
    permissionTitle: 'Calendar permission required',
    permissionBody:
      'Calendar Sync needs access to your device calendar to fetch and save events.',
    deleteTitle: 'Delete event?',
    deleteBody: 'This event will be removed permanently.',
    validationTitle: 'Missing information',
    validationBody: 'Please add a title and a valid date for this event.',
  },
};

export default STRINGS;
