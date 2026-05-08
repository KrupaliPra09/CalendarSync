/**
 * Tappable row for picking a date or time — opens the native picker.
 */
import React, { useState } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import COLORS from '../constants/colors';
import { formatDate, formatTime } from '../utils/dateUtils';

const DateTimeRow = ({ label, value, mode = 'date', onChange, minimumDate }) => {
  const [visible, setVisible] = useState(false);

  const handleChange = (_event, selected) => {
    // On Android the picker is a one-shot dialog, so always close it.
    // On iOS it's an inline spinner — keep it visible until the user dismisses.
    if (Platform.OS !== 'ios') setVisible(false);
    if (selected) onChange(selected);
  };

  const display =
    mode === 'date' ? formatDate(value) : formatTime(value);

  return (
    <>
      <TouchableOpacity
        style={styles.row}
        onPress={() => setVisible(true)}
        activeOpacity={0.8}
      >
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{display}</Text>
      </TouchableOpacity>

      {visible && (
        <DateTimePicker
          value={value instanceof Date ? value : new Date(value)}
          mode={mode}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          minimumDate={minimumDate}
          onChange={handleChange}
        />
      )}

      {/* iOS keeps the picker mounted; show a small "Done" affordance. */}
      {visible && Platform.OS === 'ios' && (
        <TouchableOpacity
          style={styles.doneBtn}
          onPress={() => setVisible(false)}
        >
          <Text style={styles.doneText}>Done</Text>
        </TouchableOpacity>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  value: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.primaryDark,
  },
  doneBtn: {
    alignSelf: 'flex-end',
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginBottom: 8,
  },
  doneText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 15,
  },
});

export default DateTimeRow;
