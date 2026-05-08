/**
 * Persists events to AsyncStorage so they survive app restarts.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@calendar_sync/events';

export const loadEvents = async () => {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    console.warn('[storage] loadEvents failed', err);
    return null;
  }
};

export const saveEvents = async (events) => {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(events));
  } catch (err) {
    console.warn('[storage] saveEvents failed', err);
  }
};

export const clearEvents = async () => {
  try {
    await AsyncStorage.removeItem(KEY);
  } catch (err) {
    console.warn('[storage] clearEvents failed', err);
  }
};
