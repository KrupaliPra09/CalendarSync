/**
 * EventForm — shared form used by both Add and Edit screens.
 * Owns its own draft state so the parent only deals with the final payload.
 */
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import COLORS from '../constants/colors';
import STRINGS from '../constants/strings';
import { validateEvent } from '../utils/validators';
import AppButton from './AppButton';
import FormField from './FormField';
import DateTimeRow from './DateTimeRow';

const buildInitialDraft = (event) => {
  if (event) {
    return {
      ...event,
      startDate: new Date(event.startDate),
      endDate: new Date(event.endDate),
    };
  }
  // Default to a one-hour slot starting on the next half hour.
  const start = new Date();
  start.setMinutes(start.getMinutes() < 30 ? 30 : 60, 0, 0);
  const end = new Date(start.getTime() + 60 * 60 * 1000);
  return {
    title: '',
    description: '',
    location: '',
    startDate: start,
    endDate: end,
    color: COLORS.primary,
  };
};

const EventForm = ({
  initialEvent,
  submitLabel = STRINGS.buttons.save,
  onSubmit,
  onCancel,
  onDelete,
  submitting = false,
}) => {
  const [draft, setDraft] = useState(() => buildInitialDraft(initialEvent));

  const patch = (updates) => setDraft((prev) => ({ ...prev, ...updates }));

  /**
   * Apply a new date but preserve the time portion of an existing field.
   * Lets users pick a date without resetting the time they already chose.
   */
  const applyDate = (field, newDate) => {
    const merged = new Date(draft[field]);
    merged.setFullYear(
      newDate.getFullYear(),
      newDate.getMonth(),
      newDate.getDate(),
    );
    patch({ [field]: merged });
  };

  /** Apply a new time, preserving the day portion. */
  const applyTime = (field, newTime) => {
    const merged = new Date(draft[field]);
    merged.setHours(newTime.getHours(), newTime.getMinutes(), 0, 0);
    patch({ [field]: merged });
  };

  const handleSubmit = () => {
    const error = validateEvent(draft);
    if (error) {
      Alert.alert(STRINGS.alerts.validationTitle, error);
      return;
    }
    onSubmit({
      ...draft,
      startDate: draft.startDate.toISOString(),
      endDate: draft.endDate.toISOString(),
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <FormField
        label={STRINGS.labels.title}
        value={draft.title}
        onChangeText={(title) => patch({ title })}
        placeholder={STRINGS.placeholders.title}
      />

      <FormField
        label={STRINGS.labels.location}
        value={draft.location}
        onChangeText={(location) => patch({ location })}
        placeholder={STRINGS.placeholders.location}
      />

      <DateTimeRow
        label={STRINGS.labels.date}
        value={draft.startDate}
        mode="date"
        onChange={(d) => {
          applyDate('startDate', d);
          applyDate('endDate', d);
        }}
      />

      <View style={styles.timesRow}>
        <View style={styles.timeCell}>
          <DateTimeRow
            label={STRINGS.labels.startTime}
            value={draft.startDate}
            mode="time"
            onChange={(t) => applyTime('startDate', t)}
          />
        </View>
        <View style={styles.timeCell}>
          <DateTimeRow
            label={STRINGS.labels.endTime}
            value={draft.endDate}
            mode="time"
            onChange={(t) => applyTime('endDate', t)}
          />
        </View>
      </View>

      <FormField
        label={STRINGS.labels.description}
        value={draft.description}
        onChangeText={(description) => patch({ description })}
        placeholder={STRINGS.placeholders.description}
        multiline
      />

      <AppButton
        label={submitLabel}
        onPress={handleSubmit}
        loading={submitting}
        style={styles.submit}
      />

      {onDelete && (
        <AppButton
          label={STRINGS.buttons.delete}
          variant="danger"
          onPress={onDelete}
          style={styles.delete}
        />
      )}

      {onCancel && (
        <AppButton
          label={STRINGS.buttons.cancel}
          variant="ghost"
          onPress={onCancel}
        />
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  timesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeCell: {
    flex: 1,
    marginRight: 8,
  },
  submit: {
    marginTop: 8,
  },
  delete: {
    marginTop: 12,
  },
});

export default EventForm;
