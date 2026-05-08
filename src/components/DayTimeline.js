/**
 * DayTimeline — vertical, time-slotted view of a single day's events.
 * Renders a 0..23 hour grid and places event blocks absolutely
 * based on their start/end times.
 */
import React, { useMemo, useState, useRef } from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  PanResponder,
  Animated,
} from 'react-native';
import COLORS from '../constants/colors';
import {
  HOURS,
  formatHourLabel,
  layoutDayEvents,
  minutesSinceMidnight,
} from '../utils/dateUtils';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const HOUR_HEIGHT = 80;
const LABEL_WIDTH = 60;
const TIMELINE_PADDING_RIGHT = 16;
const EVENT_CONTENT_WIDTH = SCREEN_WIDTH - LABEL_WIDTH - TIMELINE_PADDING_RIGHT;

const DayTimeline = ({ events, onEventPress, onEventUpdate }) => {
  const [draggingEventId, setDraggingEventId] = useState(null);
  const [scrollEnabled, setScrollEnabled] = useState(true);
  const dragY = useRef(new Animated.Value(0)).current;
  const startTop = useRef(0);

  const laidOutEvents = useMemo(() => layoutDayEvents(events), [events]);

  const createPanResponder = (event, initialTop) => PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: () => {
      setDraggingEventId(event.id);
      setScrollEnabled(false);
      startTop.current = initialTop;
      dragY.setValue(0);
    },
    onPanResponderMove: Animated.event([null, { dy: dragY }], { useNativeDriver: false }),
    onPanResponderRelease: (e, gestureState) => {
      const finalY = startTop.current + gestureState.dy;
      const totalMinutes = Math.round((finalY / HOUR_HEIGHT) * 60 / 15) * 15; // Snap to 15m
      
      const start = new Date(event.startDate);
      const end = new Date(event.endDate);
      const duration = end.getTime() - start.getTime();

      const newStart = new Date(start);
      newStart.setHours(Math.floor(totalMinutes / 60), totalMinutes % 60, 0, 0);
      const newEnd = new Date(newStart.getTime() + duration);

      onEventUpdate && onEventUpdate(event.id, {
        startDate: newStart.toISOString(),
        endDate: newEnd.toISOString(),
      });

      setDraggingEventId(null);
      setScrollEnabled(true);
    },
    onPanResponderTerminate: () => {
      setDraggingEventId(null);
      setScrollEnabled(true);
    },
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      scrollEnabled={scrollEnabled}
    >
      <View style={styles.grid}>
        {HOURS.map((h) => (
          <View key={`hour-${h}`} style={styles.hourRow}>
            <View style={styles.labelCol}>
              <Text style={styles.hourLabel}>{formatHourLabel(h)}</Text>
            </View>
            <View style={styles.lineCol}>
              <View style={styles.horizontalLine} />
            </View>
          </View>
        ))}
      </View>

      <View style={styles.eventsContainer}>
        {laidOutEvents.map(({ event, column, columns }) => {
          const startMin = minutesSinceMidnight(event.startDate);
          const endMin = minutesSinceMidnight(event.endDate);
          const duration = Math.max(30, endMin - startMin);

          const top = (startMin / 60) * HOUR_HEIGHT;
          const height = (duration / 60) * HOUR_HEIGHT;
          const colWidth = EVENT_CONTENT_WIDTH / columns;
          const left = column * colWidth;

          const isDragging = draggingEventId === event.id;
          const panResponder = createPanResponder(event, top);

          return (
            <Animated.View
              key={event.id}
              {...panResponder.panHandlers}
              style={[
                styles.eventBlock,
                {
                  top: isDragging ? Animated.add(dragY, top) : top,
                  height,
                  left,
                  width: colWidth - 2,
                  backgroundColor: event.color || COLORS.primary,
                  borderColor: event.color ? `${event.color}88` : COLORS.primaryDark,
                  zIndex: isDragging ? 100 : 1,
                  opacity: isDragging ? 0.8 : 1,
                  transform: [{ scale: isDragging ? 1.05 : 1 }],
                },
              ]}
            >
              <TouchableOpacity
                onPress={() => onEventPress && onEventPress(event)}
                activeOpacity={0.8}
                style={StyleSheet.absoluteFill}
              >
                <View style={styles.eventInner}>
                  <Text style={styles.eventTitle} numberOfLines={1}>
                    {event.title}
                  </Text>
                  {height > 30 && (
                    <Text style={styles.eventTime}>
                      {new Date(event.startDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            </Animated.View>
          );
        })}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  content: {
    paddingVertical: 12,
  },
  grid: {
    width: '100%',
  },
  hourRow: {
    flexDirection: 'row',
    height: HOUR_HEIGHT,
  },
  labelCol: {
    width: LABEL_WIDTH,
    alignItems: 'center',
    paddingTop: -8, // center label on the line
  },
  hourLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textMuted,
    marginTop: -8,
  },
  lineCol: {
    flex: 1,
    paddingRight: TIMELINE_PADDING_RIGHT,
  },
  horizontalLine: {
    height: 1,
    backgroundColor: COLORS.timelineGrid,
  },
  eventsContainer: {
    position: 'absolute',
    top: 12, // match content padding
    left: LABEL_WIDTH,
    right: TIMELINE_PADDING_RIGHT,
    bottom: 0,
  },
  eventBlock: {
    position: 'absolute',
    borderRadius: 6,
    borderLeftWidth: 4,
  },
  eventInner: {
    padding: 8,
    flex: 1,
  },
  eventTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  eventTime: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 2,
  },
});

export default DayTimeline;
