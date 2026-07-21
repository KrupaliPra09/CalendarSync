/**
 * DateNavigator — prev/next arrows around the full date label,
 * e.g. "‹  Tuesday 3 March  ›".
 */
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import SALON_COLORS from '../constants/salonTheme';

const DateNavigator = ({ label, onPrev = () => {}, onNext = () => {} }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.arrowButton} onPress={onPrev} activeOpacity={0.6}>
        <Text style={styles.arrowText}>‹</Text>
      </TouchableOpacity>

      <Text style={styles.label}>{label}</Text>

      <TouchableOpacity style={styles.arrowButton} onPress={onNext} activeOpacity={0.6}>
        <Text style={styles.arrowText}>›</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: SALON_COLORS.background,
  },
  arrowButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: {
    fontSize: 18,
    fontWeight: '700',
    color: SALON_COLORS.textPrimary,
  },
  label: {
    fontSize: 17,
    fontWeight: '700',
    color: SALON_COLORS.textPrimary,
  },
});

export default DateNavigator;
