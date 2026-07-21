/**
 * AppNavigator — single-screen stack hosting CalendarSettingsScreen, which
 * now handles Day/3 Day/Week/Month switching internally via conditional
 * rendering (see its `viewMode` state) rather than separate routes.
 */
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import CalendarSettingsScreen from '../screens/CalendarSettingsScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="CalendarSettings" component={CalendarSettingsScreen} />
  </Stack.Navigator>
);

export default AppNavigator;
