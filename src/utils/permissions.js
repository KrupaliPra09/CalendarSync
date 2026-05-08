/**
 * Calendar permission helpers.
 * Wraps react-native-calendar-events so callers don't need to know
 * the exact authorisation states each platform returns.
 */
import { Alert, Linking, Platform } from 'react-native';
import RNCalendarEvents from 'react-native-calendar-events';
import STRINGS from '../constants/strings';

/**
 * Ask the OS for read+write calendar permission.
 * Returns true when the user granted access.
 */
export const ensureCalendarPermission = async () => {
  try {
    const status = await RNCalendarEvents.checkPermissions();
    if (status === 'authorized' || status === 'fullAccess') return true;

    const requested = await RNCalendarEvents.requestPermissions();
    if (requested === 'authorized' || requested === 'fullAccess') return true;

    showPermissionAlert();
    return false;
  } catch (err) {
    console.warn('[permissions] calendar permission error', err);
    return false;
  }
};

/** Prompts the user to open settings to grant permission manually. */
export const showPermissionAlert = () => {
  Alert.alert(
    STRINGS.alerts.permissionTitle,
    STRINGS.alerts.permissionBody,
    [
      { text: STRINGS.buttons.cancel, style: 'cancel' },
      {
        text: 'Open settings',
        onPress: () => {
          if (Platform.OS === 'ios') Linking.openURL('app-settings:');
          else Linking.openSettings();
        },
      },
    ],
    { cancelable: true },
  );
};
