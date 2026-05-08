/**
 * EditEventScreen — edit or delete an existing event.
 */
import React from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../constants/colors';
import STRINGS from '../constants/strings';
import { useEvents } from '../services/EventsContext';
import EventForm from '../components/EventForm';
import ScreenHeader from '../components/ScreenHeader';

const EditEventScreen = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { getEventById, updateEvent, removeEvent } = useEvents();

  const eventId = route?.params?.eventId;
  const event = getEventById(eventId);

  if (!event) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <ScreenHeader
          title={STRINGS.screens.editEvent}
          showBack
          onBack={() => navigation.goBack()}
        />
      </View>
    );
  }

  const handleSubmit = (payload) => {
    updateEvent(eventId, payload);
    navigation.goBack();
  };

  const handleDelete = () => {
    Alert.alert(
      STRINGS.alerts.deleteTitle,
      STRINGS.alerts.deleteBody,
      [
        { text: STRINGS.buttons.cancel, style: 'cancel' },
        {
          text: STRINGS.buttons.delete,
          style: 'destructive',
          onPress: () => {
            removeEvent(eventId);
            // Pop twice to clear the details screen too.
            navigation.popToTop();
          },
        },
      ],
      { cancelable: true },
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScreenHeader
        title={STRINGS.screens.editEvent}
        showBack
        onBack={() => navigation.goBack()}
      />
      <EventForm
        initialEvent={event}
        submitLabel={STRINGS.buttons.update}
        onSubmit={handleSubmit}
        onDelete={handleDelete}
        onCancel={() => navigation.goBack()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});

export default EditEventScreen;
