/**
 * AppNavigator — bottom tabs (Calendar / Events) wrapped in a native stack
 * so each tab can push detail/edit screens.
 */
import React from 'react';
import { Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import COLORS from '../constants/colors';
import STRINGS from '../constants/strings';

import HomeScreen from '../screens/HomeScreen';
import EventListScreen from '../screens/EventListScreen';
import AddEventScreen from '../screens/AddEventScreen';
import EditEventScreen from '../screens/EditEventScreen';
import EventDetailsScreen from '../screens/EventDetailsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/** Bottom tab navigator — visible at the root. */
const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: COLORS.primary,
      tabBarInactiveTintColor: COLORS.textMuted,
      tabBarStyle: {
        height: 60,
        paddingTop: 6,
        paddingBottom: 8,
        borderTopColor: COLORS.border,
      },
      tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
    }}
  >
    <Tab.Screen
      name="Calendar"
      component={HomeScreen}
      options={{
        title: STRINGS.tabs.calendar,
        tabBarIcon: ({ color }) => <TabIcon icon="📅" color={color} />,
      }}
    />
    <Tab.Screen
      name="Events"
      component={EventListScreen}
      options={{
        title: STRINGS.tabs.events,
        tabBarIcon: ({ color }) => <TabIcon icon="📋" color={color} />,
      }}
    />
  </Tab.Navigator>
);

const TabIcon = ({ icon, color }) => (
  <Text style={{ fontSize: 18, color }}>{icon}</Text>
);

const AppNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      contentStyle: { backgroundColor: COLORS.background },
    }}
  >
    <Stack.Screen name="Tabs" component={TabNavigator} />
    <Stack.Screen
      name="AddEvent"
      component={AddEventScreen}
      options={{ presentation: 'modal' }}
    />
    <Stack.Screen name="EditEvent" component={EditEventScreen} />
    <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
  </Stack.Navigator>
);

export default AppNavigator;
