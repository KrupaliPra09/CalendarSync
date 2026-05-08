/**
 * Circular FAB used to launch the "Add event" flow from list/calendar screens.
 */
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import COLORS from '../constants/colors';

const FloatingActionButton = ({ onPress, icon = '+', style }) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.fab, style]}
    activeOpacity={0.85}
  >
    <Text style={styles.icon}>{icon}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 24,
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: '#C2E7FF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  icon: {
    color: '#001D35',
    fontSize: 32,
    fontWeight: '300',
  },
});

export default FloatingActionButton;
