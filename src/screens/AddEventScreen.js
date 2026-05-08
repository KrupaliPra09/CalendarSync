/**
 * AddEventScreen — create a new event using the shared EventForm.
 */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../constants/colors';
import STRINGS from '../constants/strings';
import { useEvents } from '../services/EventsContext';
import EventForm from '../components/EventForm';
import ScreenHeader from '../components/ScreenHeader';

const AddEventScreen = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { addEvent } = useEvents();

  // Optional starting date passed from the calendar's "+" button.
  const initialDate = route?.params?.initialDate;
  const initialEvent = initialDate
    ? buildSeedFromDate(initialDate)
    : undefined;

  const handleSubmit = (payload) => {
    addEvent(payload);
    navigation.goBack();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScreenHeader
        title={STRINGS.screens.addEvent}
        showBack
        onBack={() => navigation.goBack()}
      />
      <EventForm
        initialEvent={initialEvent}
        submitLabel={STRINGS.buttons.save}
        onSubmit={handleSubmit}
        onCancel={() => navigation.goBack()}
      />
    </View>
  );
};

const buildSeedFromDate = (yyyymmdd) => {
  const [y, m, d] = yyyymmdd.split('-').map(Number);
  const start = new Date(y, m - 1, d, 9, 0, 0, 0);
  const end = new Date(y, m - 1, d, 10, 0, 0, 0);
  return {
    title: '',
    description: '',
    location: '',
    startDate: start,
    endDate: end,
    color: COLORS.primary,
  };
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});

export default AddEventScreen;
