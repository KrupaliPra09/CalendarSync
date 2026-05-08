/**
 * Lightweight date helpers used across screens/components.
 * Avoid pulling in moment/dayjs to keep the bundle slim.
 */

const pad = (n) => String(n).padStart(2, '0');

/** Format a Date or ISO string into "YYYY-MM-DD" — the format react-native-calendars expects. */
export const toDateKey = (value) => {
  const d = value instanceof Date ? value : new Date(value);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

/** Pretty date — e.g. "Mon, 8 May 2026". */
export const formatDate = (value) => {
  const d = value instanceof Date ? value : new Date(value);
  return d.toLocaleDateString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};
/**
 * Builds the markedDates object for react-native-calendars.
 * Dots appear on days that have events; the selected date gets a filled circle.
 */
export const buildMarkedDates = (events, selectedDate, primaryColor) => {
  const marked = {};

  // Add a dot for every day that has at least one event
  for (const event of events) {
    const key = toDateKey(event.startDate);
    if (!marked[key]) {
      marked[key] = { dots: [{ color: primaryColor }], marked: true };
    }
  }

  // Highlight the selected date
  marked[selectedDate] = {
    ...(marked[selectedDate] || {}),
    selected: true,
    selectedColor: primaryColor,
  };

  return marked;
};

/** Long date — e.g. "Friday, 8 May". */
export const formatLongDate = (value) => {
  const d = value instanceof Date ? value : new Date(value);
  return d.toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
};

/** Pretty time — e.g. "9:30 AM". */
export const formatTime = (value) => {
  const d = value instanceof Date ? value : new Date(value);
  return d.toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  });
};

/** "9:30 AM – 10:00 AM" */
export const formatTimeRange = (start, end) =>
  `${formatTime(start)} – ${formatTime(end)}`;

/** Returns a new Date n days from `base`. */
export const addDays = (base, n) => {
  const d = new Date(base);
  d.setDate(d.getDate() + n);
  return d;
};

/** Same as addDays but returns an ISO string (used by dummyData). */
export const addDaysISO = (base, n) => addDays(base, n).toISOString();

/** Returns ISO string for `base` at the given hour/minute. */
export const atTimeISO = (base, hour, minute) => {
  const d = new Date(base);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
};

/** Sort events ascending by startDate. */
export const sortByStart = (events) =>
  [...events].sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
  );

/** Group events into a map keyed by YYYY-MM-DD. */
export const groupByDate = (events) => {
  const grouped = {};
  for (const event of events) {
    const key = toDateKey(event.startDate);
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(event);
  }
  Object.keys(grouped).forEach((k) => {
    grouped[k] = sortByStart(grouped[k]);
  });
  return grouped;
};

/** True if the given date is today. */
export const isToday = (value) => toDateKey(value) === toDateKey(new Date());

/* ------------------------------------------------------------------ */
/*  Week / hour helpers (used by Week & Day views)                     */
/* ------------------------------------------------------------------ */

/** Get the Sunday-anchored start of the week containing `date`. */
export const getWeekStart = (date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - d.getDay());
  return d;
};

/** Returns the 7 Date objects (Sun → Sat) of the week containing `date`. */
export const getWeekDays = (date) => {
  const start = getWeekStart(date);
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
};

export const WEEKDAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
export const WEEKDAY_LABELS_LONG = [
  'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat',
];

/** 0..23 hour bucket list used by the day timeline. */
export const HOURS = Array.from({ length: 24 }, (_, h) => h);

/** Format an hour as a label — 0 → "12 AM", 13 → "1 PM". */
export const formatHourLabel = (h) => {
  if (h === 0) return '12 AM';
  if (h === 12) return '12 PM';
  return h < 12 ? `${h} AM` : `${h - 12} PM`;
};

/** Minutes since midnight for a Date or ISO string. */
export const minutesSinceMidnight = (value) => {
  const d = value instanceof Date ? value : new Date(value);
  return d.getHours() * 60 + d.getMinutes();
};

/** Return month/year title — "May 2026". */
export const formatMonthYear = (value) => {
  const d = value instanceof Date ? value : new Date(value);
  return d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
};

/* ------------------------------------------------------------------ */
/*  Timeline layout (handles overlapping events Google-Calendar-style) */
/* ------------------------------------------------------------------ */

/**
 * Lays events out in vertical columns so overlapping events sit
 * side-by-side instead of on top of each other.
 *
 * Returns an array of `{ event, column, columns }` where `column`
 * is this event's column index and `columns` is the total number
 * of columns in its overlap-cluster — callers use these to compute
 * pixel width/left offset.
 */
export const layoutDayEvents = (events) => {
  if (!events || events.length === 0) return [];
  const sorted = sortByStart(events);

  // Group consecutive overlapping events into clusters.
  const clusters = [];
  let current = [];
  let clusterEnd = 0;

  for (const e of sorted) {
    const start = new Date(e.startDate).getTime();
    const end = new Date(e.endDate).getTime();
    if (current.length === 0 || start < clusterEnd) {
      current.push(e);
      clusterEnd = Math.max(clusterEnd, end);
    } else {
      clusters.push(current);
      current = [e];
      clusterEnd = end;
    }
  }
  if (current.length) clusters.push(current);

  // Within each cluster, place events into columns greedily.
  const result = [];
  for (const cluster of clusters) {
    const columns = [];
    for (const e of cluster) {
      const start = new Date(e.startDate).getTime();
      let placed = false;
      for (let i = 0; i < columns.length; i++) {
        const last = columns[i][columns[i].length - 1];
        if (new Date(last.endDate).getTime() <= start) {
          columns[i].push(e);
          result.push({ event: e, column: i });
          placed = true;
          break;
        }
      }
      if (!placed) {
        columns.push([e]);
        result.push({ event: e, column: columns.length - 1 });
      }
    }
    // Tag every event with the cluster's total column count.
    const total = columns.length;
    for (const e of cluster) {
      const entry = result.find((r) => r.event === e);
      entry.columns = total;
    }
  }

  return result;
};

/** 
 * Returns the ~35-42 days needed to fill a month grid (7 columns).
 * Includes padding days from prev/next months.
 */
export const getMonthGridDays = (date) => {
  const d = new Date(date);
  const first = new Date(d.getFullYear(), d.getMonth(), 1);
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0);
  
  const start = new Date(first);
  start.setDate(first.getDate() - first.getDay()); // Sunday start
  
  const days = [];
  const totalDays = 42; // standard 6x7 grid
  for (let i = 0; i < totalDays; i++) {
    days.push(addDays(start, i));
  }
  return days;
};
