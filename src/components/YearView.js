/**
 * YearView — high-level grid of 12 months for the selected year.
 */
import React, { useMemo } from 'react';
import { Dimensions, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import COLORS from '../constants/colors';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 48) / 3;

const YearItem = ({ year, onMonthSelect }) => {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  const renderMiniMonth = (monthIndex) => {
    const monthName = months[monthIndex];
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const firstDay = new Date(year, monthIndex, 1).getDay();
    
    const days = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);

    return (
      <TouchableOpacity
        key={monthName}
        style={styles.monthContainer}
        onPress={() => onMonthSelect(`${year}-${String(monthIndex + 1).padStart(2, '0')}-01`)}
      >
        <Text style={styles.monthTitle}>{monthName}</Text>
        <View style={styles.daysGrid}>
          {days.map((d, i) => (
            <View key={i} style={styles.miniDay}>
              {d && <Text style={styles.miniDayText}>{d}</Text>}
            </View>
          ))}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.yearSection}>
      <Text style={styles.yearTitle}>{year}</Text>
      <View style={styles.grid}>
        {months.map((_, i) => renderMiniMonth(i))}
      </View>
    </View>
  );
};

const YearView = ({ selectedDate, onMonthSelect }) => {
  const currentYear = new Date(selectedDate).getFullYear();
  // Generate a range of years: -5 to +5 from current
  const years = useMemo(() => {
    return Array.from({ length: 11 }, (_, i) => currentYear - 5 + i);
  }, [currentYear]);

  return (
    <FlatList
      data={years}
      keyExtractor={(item) => `year-${item}`}
      renderItem={({ item }) => (
        <YearItem year={item} onMonthSelect={onMonthSelect} />
      )}
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      initialScrollIndex={5}
      getItemLayout={(data, index) => ({
        length: 600, // Estimated height of a year section
        offset: 600 * index,
        index,
      })}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  content: {
    padding: 16,
  },
  yearSection: {
    marginBottom: 40,
  },
  yearTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 20,
    marginLeft: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  monthContainer: {
    width: COLUMN_WIDTH,
    marginBottom: 24,
    padding: 4,
  },
  monthTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 8,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
  },
  miniDay: {
    width: COLUMN_WIDTH / 7.5,
    height: COLUMN_WIDTH / 7.5,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 0.5,
  },
  miniDayText: {
    fontSize: 6,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
});

export default YearView;
