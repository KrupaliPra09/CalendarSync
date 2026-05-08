/**
 * EventsContext — single source of truth for events used by every screen.
 *
 * - On first launch, seeds the store with sample data so the UI is never empty.
 * - Persists locally to AsyncStorage.
 * - Optionally pulls events from the device calendar via syncFromDevice().
 */
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import DUMMY_EVENTS from '../constants/dummyData';
import { loadEvents, saveEvents } from './storage';
import { fetchDeviceEvents } from './calendarService';
import { addDays, sortByStart } from '../utils/dateUtils';

const EventsContext = createContext(null);

/** Generate a stable, locally-unique id. */
const uid = () =>
  `evt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const EventsProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [hydrated, setHydrated] = useState(false);
  const [syncing, setSyncing] = useState(false);

  // Hydrate from storage on mount; seed with dummy data when empty.
  useEffect(() => {
    (async () => {
      const stored = await loadEvents();
      const initial = stored && stored.length ? stored : DUMMY_EVENTS;
      setEvents(initial);
      setHydrated(true);
    })();
  }, []);

  // Keep storage in sync after hydration.
  useEffect(() => {
    if (hydrated) saveEvents(events);
  }, [events, hydrated]);

  const addEvent = useCallback((draft) => {
    const event = { ...draft, id: draft.id || uid(), source: 'app' };
    setEvents((prev) => sortByStart([...prev, event]));
    return event;
  }, []);

  const updateEvent = useCallback((id, patch) => {
    setEvents((prev) =>
      sortByStart(prev.map((e) => (e.id === id ? { ...e, ...patch } : e))),
    );
  }, []);

  const removeEvent = useCallback((id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const getEventById = useCallback(
    (id) => events.find((e) => e.id === id) || null,
    [events],
  );

  /**
   * Pull a 60-day window of device events and merge them in.
   * Existing device-sourced rows are replaced so duplicates don't pile up.
   */
  const syncFromDevice = useCallback(async () => {
    setSyncing(true);
    try {
      const start = addDays(new Date(), -30);
      const end = addDays(new Date(), 60);
      const deviceEvents = await fetchDeviceEvents(start, end);
      setEvents((prev) => {
        const appOnly = prev.filter((e) => e.source !== 'device');
        return sortByStart([...appOnly, ...deviceEvents]);
      });
      return deviceEvents.length;
    } finally {
      setSyncing(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      events,
      hydrated,
      syncing,
      addEvent,
      updateEvent,
      removeEvent,
      getEventById,
      syncFromDevice,
    }),
    [
      events,
      hydrated,
      syncing,
      addEvent,
      updateEvent,
      removeEvent,
      getEventById,
      syncFromDevice,
    ],
  );

  return (
    <EventsContext.Provider value={value}>{children}</EventsContext.Provider>
  );
};

/** Hook used by screens/components to read & mutate the event store. */
export const useEvents = () => {
  const ctx = useContext(EventsContext);
  if (!ctx)
    throw new Error('useEvents must be used inside an <EventsProvider>');
  return ctx;
};
