/**
 * ToggleSwitch — custom black-track/white-knob switch matching
 * designs/cal-setting.png (styled explicitly rather than the platform
 * Switch component, whose look diverges between iOS/Android).
 */
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import SALON_COLORS from '../constants/salonTheme';

const TRACK_WIDTH = 46;
const TRACK_HEIGHT = 26;
const KNOB_SIZE = 20;
const KNOB_INSET = 3;

const ToggleSwitch = ({ value, defaultValue = false, onValueChange = () => {} }) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isOn = value !== undefined ? value : internalValue;

  const handlePress = () => {
    const next = !isOn;
    if (value === undefined) {
      setInternalValue(next);
    }
    onValueChange(next);
  };

  return (
    <TouchableOpacity
      style={[styles.track, isOn ? styles.trackOn : styles.trackOff]}
      onPress={handlePress}
      activeOpacity={0.85}
    >
      <View style={[styles.knob, isOn && styles.knobShadow]} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  track: {
    width: TRACK_WIDTH,
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    justifyContent: 'center',
  },
  trackOn: {
    backgroundColor: SALON_COLORS.avatarBackground,
    alignItems: 'flex-end',
  },
  trackOff: {
    backgroundColor: SALON_COLORS.segmentTrack,
    alignItems: 'flex-start',
  },
  knob: {
    width: KNOB_SIZE,
    height: KNOB_SIZE,
    borderRadius: KNOB_SIZE / 2,
    backgroundColor: SALON_COLORS.background,
    marginHorizontal: KNOB_INSET,
  },
  knobShadow: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 1,
  },
});

export default ToggleSwitch;
