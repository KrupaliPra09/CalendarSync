/**
 * FullWeekView — 7-column grid view of a single week.
 * Each column is a day with its own vertical list of events.
 * This provides a "full screen" experience for the week.
 */
import React, { useMemo, useRef } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View, ScrollView, PanResponder, Animated } from 'react-native';
import COLORS from '../constants/colors';
import { getWeekDays, toDateKey, isToday } from '../utils/dateUtils';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 16) / 7;

const FullWeekView = ({ selectedDate, eventsByDate, onEventPress, onSelectDate, onEventUpdate }) => {
  const days = useMemo(() => getWeekDays(new Date(selectedDate)), [selectedDate]);

  const handleDrop = (event, dy) => {
    // Each minute is roughly 0.5 pixels if we assume 12h = 360px
    // Let's use a simpler approach: each 10px is 15 mins? 
    // Actually, in FullWeekView, height is not fixed by time.
    // So drag-and-drop is better as a "move to another day" or "reorder".
    // But since the user wants "editing", I'll implement a simple vertical shift.
    
    const start = new Date(event.startDate);
    const end = new Date(event.endDate);
    const shiftMinutes = Math.round(dy / 2); // 1px = 2 mins approx
    
    const newStart = new Date(start.getTime() + shiftMinutes * 60000);
    const newEnd = new Date(end.getTime() + shiftMinutes * 60000);
    
    onEventUpdate && onEventUpdate(event.id, {
      startDate: newStart.toISOString(),
      endDate: newEnd.toISOString(),
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((label, i) => (
          <View key={i} style={styles.headerCell}>
            <Text style={styles.headerLabel}>{label}</Text>
          </View>
        ))}
      </View>
      
      <View style={styles.grid}>
        {days.map((d) => {
          const key = toDateKey(d);
          const dayEvents = eventsByDate[key] || [];
          const active = isToday(d);
          const selected = key === selectedDate;

          return (
            <View key={key} style={[styles.column, selected && styles.selectedColumn]}>
              <TouchableOpacity onPress={() => onSelectDate(key)}>
                <View style={[styles.dateBubble, active && styles.todayBubble]}>
                  <Text style={[styles.dateText, active && styles.todayText]}>{d.getDate()}</Text>
                </View>
              </TouchableOpacity>
              
              <ScrollView style={styles.eventList} showsVerticalScrollIndicator={false}>
                {dayEvents.map((e) => (
                  <DraggableEvent
                    key={e.id}
                    event={e}
                    onPress={onEventPress}
                    onDrop={handleDrop}
                  />
                ))}
              </ScrollView>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const DraggableEvent = ({ event, onPress, onDrop }) => {
  const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        pan.setOffset({ x: pan.x._value, y: pan.y._value });
      },
      onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], { useNativeDriver: false }),
      onPanResponderRelease: (e, gestureState) => {
        pan.flattenOffset();
        if (Math.abs(gestureState.dy) > 10) {
          onDrop(event, gestureState.dy);
        } else {
          onPress(event);
        }
        Animated.spring(pan, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
      },
    })
  ).current;

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.eventBlock,
        { backgroundColor: event.color || COLORS.primary },
        { transform: [{ translateX: pan.x }, { translateY: pan.y }] }
      ]}
    >
      <Text style={styles.eventTitle} numberOfLines={2}>{event.title}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
    paddingHorizontal: 8,
  },
  headerCell: {
    width: COLUMN_WIDTH,
    paddingVertical: 8,
    alignItems: 'center',
  },
  headerLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  grid: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 8,
  },
  column: {
    width: COLUMN_WIDTH,
    borderRightWidth: 0.5,
    borderRightColor: COLORS.divider,
    paddingTop: 8,
  },
  selectedColumn: {
    backgroundColor: '#F8F9FD',
  },
  dateBubble: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 8,
  },
  todayBubble: {
    backgroundColor: COLORS.primary,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  todayText: {
    color: '#FFFFFF',
  },
  eventList: {
    flex: 1,
  },
  eventBlock: {
    marginHorizontal: 2,
    marginBottom: 4,
    padding: 4,
    borderRadius: 4,
    minHeight: 40,
  },
  eventTitle: {
    fontSize: 9,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default FullWeekView;
