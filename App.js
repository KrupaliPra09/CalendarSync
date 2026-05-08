/**
 * Calendar Sync — root component.
 * Wires up safe-area, navigation and the global events store.
 */
import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';

import COLORS from './src/constants/colors';
import { EventsProvider } from './src/services/EventsContext';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => (
  <SafeAreaProvider>
    <EventsProvider>
      <NavigationContainer>
        <StatusBar
          barStyle="light-content"
          backgroundColor={COLORS.primary}
          translucent={false}
        />
        <View style={styles.root}>
          <AppNavigator />
        </View>
      </NavigationContainer>
    </EventsProvider>
  </SafeAreaProvider>
);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});

export default App;
