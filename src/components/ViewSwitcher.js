/**
 * ViewSwitcher — segmented control (My Day / Calendar / Team) plus the
 * search and filter icon buttons to its right. Active segment gets a
 * white pill background with a subtle shadow.
 */
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VIEW_SWITCHER_OPTIONS } from '../constants/salonCalendar';
import SALON_COLORS from '../constants/salonTheme';

const ViewSwitcher = ({
  options = VIEW_SWITCHER_OPTIONS,
  selected = 'Calendar',
  onSelect = () => {},
  onSearchPress = () => {},
  onFilterPress = () => {},
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.segmentWrapper}>
        {options.map(option => {
          const isActive = option === selected;
          return (
            <TouchableOpacity
              key={option}
              style={[styles.segment, isActive && styles.segmentActive]}
              onPress={() => onSelect(option)}
              activeOpacity={0.8}
            >
              <Text style={[styles.segmentText, isActive && styles.segmentTextActive]}>
                {option}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity style={styles.actionButton} onPress={onSearchPress} activeOpacity={0.7}>
        <Text style={styles.searchIcon}>🔍</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionButton} onPress={onFilterPress} activeOpacity={0.7}>
        <View style={styles.filterIcon}>
          <View style={[styles.filterBar, { width: 13 }]} />
          <View style={[styles.filterBar, { width: 9 }]} />
          <View style={[styles.filterBar, { width: 5 }]} />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: SALON_COLORS.background,
  },
  segmentWrapper: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: SALON_COLORS.segmentTrack,
    borderRadius: 20,
    padding: 3,
  },
  segment: {
    flex: 1,
    paddingVertical: 7,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 17,
  },
  segmentActive: {
    backgroundColor: SALON_COLORS.background,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '600',
    color: SALON_COLORS.textSecondary,
  },
  segmentTextActive: {
    color: SALON_COLORS.textPrimary,
  },
  actionButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: SALON_COLORS.segmentTrack,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  searchIcon: {
    fontSize: 14,
  },
  filterIcon: {
    alignItems: 'flex-start',
  },
  filterBar: {
    height: 2,
    borderRadius: 1,
    backgroundColor: SALON_COLORS.textPrimary,
    marginVertical: 1.5,
  },
});

export default ViewSwitcher;
