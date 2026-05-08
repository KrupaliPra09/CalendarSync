import React, { useCallback, useMemo, useState, useRef } from 'react';
import {
  Dimensions,
  StyleSheet,
  Text,
  View,
  PanResponder,
  Animated,
  TouchableOpacity,
} from 'react-native';
import COLORS from '../constants/colors';
import {
  WEEKDAY_LABELS_LONG,
  getMonthGridDays,
  toDateKey,
  formatMonthYear,
} from '../utils/dateUtils';

const { width } = Dimensions.get('window');
const GRID_PADDING = 16;
const CELL_WIDTH = (width - GRID_PADDING * 2) / 7;
const CELL_HEIGHT = 100;

const DraggableEvent = ({ event, onDragMove, onDrop }) => {
  const dragPos = useRef(new Animated.ValueXY()).current;
  const [isDragging, setIsDragging] = useState(false);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        setIsDragging(true);
        dragPos.setValue({ x: 0, y: 0 });
      },
      onPanResponderMove: (e, gestureState) => {
        Animated.event([null, { dx: dragPos.x, dy: dragPos.y }], { useNativeDriver: false })(e, gestureState);
        onDragMove(gestureState.moveX, gestureState.moveY);
      },
      onPanResponderRelease: (e, gestureState) => {
        setIsDragging(false);
        onDrop(event, gestureState.moveX, gestureState.moveY);
        Animated.spring(dragPos, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
      },
      onPanResponderTerminate: () => {
        setIsDragging(false);
        dragPos.setValue({ x: 0, y: 0 });
      },
    })
  ).current;

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.eventBar,
        { backgroundColor: event.color || COLORS.primary },
        isDragging && styles.draggingBar,
        isDragging && { transform: [{ translateX: dragPos.x }, { translateY: dragPos.y }] }
      ]}
    >
      <Text style={styles.eventTitle} numberOfLines={1}>
        {event.title}
      </Text>
    </Animated.View>
  );
};

const MonthView = ({ eventsByDate, selectedDate, onSelectDate, onMonthChange, onEventUpdate }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date(selectedDate));
  const [hoveredDate, setHoveredDate] = useState(null);
  const gridOffset = useRef({ x: 0, y: 0 }).current;
  const days = useMemo(() => getMonthGridDays(currentMonth), [currentMonth]);

  const getTargetDate = (moveX, moveY) => {
    // Use measured grid offset for accuracy
    const col = Math.floor((moveX - gridOffset.x) / CELL_WIDTH);
    const row = Math.floor((moveY - gridOffset.y) / CELL_HEIGHT);

    if (col >= 0 && col < 7 && row >= 0 && row < 6) {
      const index = row * 7 + col;
      if (days[index]) return toDateKey(days[index]);
    }
    return null;
  };

  const handleDragMove = (x, y) => {
    const target = getTargetDate(x, y);
    if (target !== hoveredDate) setHoveredDate(target);
  };

  const handleDrop = (event, moveX, moveY) => {
    const targetDate = getTargetDate(moveX, moveY);
    if (targetDate) {
      const oldStart = new Date(event.startDate);
      const oldEnd = new Date(event.endDate);
      const duration = oldEnd.getTime() - oldStart.getTime();

      const [y, m, d] = targetDate.split('-').map(Number);
      const newStart = new Date(y, m - 1, d, oldStart.getHours(), oldStart.getMinutes());
      const newEnd = new Date(newStart.getTime() + duration);

      onEventUpdate && onEventUpdate(event.id, {
        startDate: newStart.toISOString(),
        endDate: newEnd.toISOString(),
      });
    }
    setHoveredDate(null);
  };

  const changeMonth = (offset) => {
    const next = new Date(currentMonth);
    next.setMonth(currentMonth.getMonth() + offset);
    setCurrentMonth(next);
    onMonthChange && onMonthChange(toDateKey(next));
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => changeMonth(-1)} style={styles.monthNav}>
          <Text style={styles.navText}>{'<'}</Text>
        </TouchableOpacity>
        <Text style={styles.monthTitle}>{formatMonthYear(currentMonth)}</Text>
        <TouchableOpacity onPress={() => changeMonth(1)} style={styles.monthNav}>
          <Text style={styles.navText}>{'>'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.weekdayRow}>
        {WEEKDAY_LABELS_LONG.map((day, i) => (
          <Text key={`weekday-${i}`} style={styles.weekdayLabel}>
            {day.charAt(0)}
          </Text>
        ))}
      </View>

      <View 
        style={styles.grid}
        onLayout={(e) => {
          // Measure where the grid starts relative to the screen
          e.target.measure((x, y, w, h, px, py) => {
            gridOffset.x = px;
            gridOffset.y = py;
          });
        }}
      >
        {days.map((date) => {
          const key = toDateKey(date);
          const dayEvents = eventsByDate[key] || [];
          const isSelected = key === selectedDate;
          const isHovered = key === hoveredDate;
          const isCurrentMonth = date.getMonth() === currentMonth.getMonth();

          return (
            <View
              key={key}
              style={[
                styles.cell,
                isSelected && styles.selectedCell,
                isHovered && styles.hoveredCell,
                !isCurrentMonth && styles.otherMonthCell,
              ]}
            >
              <TouchableOpacity
                onPress={() => onSelectDate(key)}
                style={styles.cellContent}
              >
                <Text style={[styles.dayText, !isCurrentMonth && styles.otherDayText]}>
                  {date.getDate()}
                </Text>
                <View style={styles.eventContainer}>
                  {dayEvents.slice(0, 3).map((event) => (
                    <DraggableEvent
                      key={event.id}
                      event={event}
                      onDragMove={handleDragMove}
                      onDrop={handleDrop}
                    />
                  ))}
                  {dayEvents.length > 3 && (
                    <Text style={styles.moreText}>+{dayEvents.length - 3} more</Text>
                  )}
                </View>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: COLORS.surface,
    paddingHorizontal: GRID_PADDING,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  monthNav: {
    padding: 10,
  },
  navText: {
    fontSize: 20,
    color: COLORS.primary,
    fontWeight: '700',
  },
  weekdayRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
    paddingBottom: 8,
  },
  weekdayLabel: {
    flex: 1,
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    width: CELL_WIDTH,
    height: CELL_HEIGHT,
    borderRightWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: COLORS.divider,
    padding: 2,
  },
  selectedCell: {
    backgroundColor: '#F0F7FF',
  },
  hoveredCell: {
    backgroundColor: '#E3F2FD',
    borderColor: '#2196F3',
    borderWidth: 1,
  },
  otherMonthCell: {
    backgroundColor: '#FAFAFA',
  },
  cellContent: {
    flex: 1,
  },
  dayText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  otherDayText: {
    color: COLORS.textMuted,
  },
  eventContainer: {
    flex: 1,
  },
  eventBar: {
    height: 18,
    borderRadius: 3,
    marginBottom: 1,
    paddingHorizontal: 4,
    justifyContent: 'center',
  },
  draggingBar: {
    zIndex: 1000,
    elevation: 10,
    opacity: 0.8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  eventTitle: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  moreText: {
    fontSize: 8,
    color: COLORS.textMuted,
    marginTop: 1,
  },
  draggingGhost: {
    position: 'absolute',
    width: CELL_WIDTH - 4,
    height: 18,
    borderRadius: 3,
    paddingHorizontal: 4,
    justifyContent: 'center',
    zIndex: 1000,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    opacity: 0.9,
  },
});

export default MonthView;
