# Calendar Sync

A React Native CLI (JavaScript) application for managing calendar events with native device calendar integration.

## Features

- View events on a monthly calendar with marked dates
- Browse all upcoming events grouped by day
- Add, edit and delete events (title / date / time / location / notes)
- Sync events from the device calendar (Android & iOS)
- Persistent storage so events survive app restarts
- Permission handling for both Android and iOS
- Modern, responsive UI with reusable components

## Project Structure

```
CalendarSync/
├── android/                      # Native Android project
├── ios/                          # Native iOS project
├── src/
│   ├── components/               # Reusable UI components
│   │   ├── AppButton.js
│   │   ├── DateTimeRow.js
│   │   ├── EmptyState.js
│   │   ├── EventCard.js
│   │   ├── EventForm.js
│   │   ├── FloatingActionButton.js
│   │   ├── FormField.js
│   │   └── ScreenHeader.js
│   ├── constants/                # App-wide constants
│   │   ├── colors.js
│   │   ├── dummyData.js
│   │   └── strings.js
│   ├── navigation/               # Navigation config
│   │   └── AppNavigator.js
│   ├── screens/                  # Top-level screens
│   │   ├── AddEventScreen.js
│   │   ├── EditEventScreen.js
│   │   ├── EventDetailsScreen.js
│   │   ├── EventListScreen.js
│   │   └── HomeScreen.js
│   ├── services/                 # State + native bridges
│   │   ├── EventsContext.js      # Global event store (React Context)
│   │   ├── calendarService.js    # Wrapper around react-native-calendar-events
│   │   └── storage.js            # AsyncStorage persistence
│   └── utils/                    # Helpers
│       ├── dateUtils.js
│       ├── permissions.js
│       └── validators.js
├── App.js                        # Root component
├── index.js                      # RN entry point
├── package.json
└── README.md
```

## Installation

### 1. Install JavaScript dependencies

```bash
npm install
```

The required packages are already declared in `package.json`. If you ever need to install them manually:

```bash
# Navigation
npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs
npm install react-native-screens react-native-safe-area-context react-native-gesture-handler

# Calendar UI
npm install react-native-calendars

# Device calendar integration
npm install react-native-calendar-events

# Date / time picker
npm install @react-native-community/datetimepicker

# Persistence
npm install @react-native-async-storage/async-storage
```

### 2. iOS — install CocoaPods

```bash
cd ios && pod install && cd ..
# or:
npm run pod-install
```

### 3. Run the app

```bash
# Start Metro
npm start

# In another terminal:
npm run android   # Android emulator or device
npm run ios       # iOS simulator (macOS only)
```

## Permissions

### Android

Permissions are declared in `android/app/src/main/AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.READ_CALENDAR" />
<uses-permission android:name="android.permission.WRITE_CALENDAR" />
```

Android 6+ requires runtime permission requests — handled automatically by `src/utils/permissions.js` via `react-native-calendar-events`.

### iOS

Usage strings are declared in `ios/CalendarSync/Info.plist`:

- `NSCalendarsUsageDescription` (iOS < 17)
- `NSCalendarsFullAccessUsageDescription` (iOS 17+)
- `NSCalendarsWriteOnlyAccessUsageDescription` (iOS 17+)
- `NSRemindersUsageDescription`
- `NSContactsUsageDescription` (optional)

The user is prompted the first time the app reads or writes to the device calendar.

## How it works

- `EventsContext` is the single source of truth. It hydrates from AsyncStorage on launch (or seeds from `dummyData.js` if storage is empty).
- The Home screen shows a monthly `Calendar` from `react-native-calendars`. Tapping a day filters the events list below.
- The Events screen shows all upcoming events grouped by day.
- The "+" floating button on either tab opens the **AddEvent** modal, which uses the shared `EventForm`.
- Tapping an event card opens **EventDetails**, from where you can edit (reusing `EventForm`) or delete.
- The sync icon in the calendar header pulls events from the device calendar via `react-native-calendar-events` (60-day window).

## Sample data

`src/constants/dummyData.js` ships five sample events spread across the next week so the UI is never empty on first run. To reset, uninstall and reinstall the app — or call `clearEvents()` from `src/services/storage.js`.

## Tech stack

- React Native CLI (JavaScript)
- Functional components + Hooks
- React Navigation 7 (native-stack + bottom-tabs)
- react-native-calendars (calendar view)
- react-native-calendar-events (device calendar bridge)
- @react-native-community/datetimepicker (native pickers)
- @react-native-async-storage/async-storage (local persistence)

## Troubleshooting

- **Pods fail to install on iOS:** make sure you have CocoaPods 1.13+ and that `cd ios && pod install` runs cleanly.
- **`react-native-calendar-events` build issues on Android:** ensure `compileSdkVersion` and `targetSdkVersion` in `android/build.gradle` are 33+.
- **Permission denied repeatedly:** open OS Settings → app → Permissions and grant Calendar access manually. The in-app alert will offer a shortcut to the right screen.
