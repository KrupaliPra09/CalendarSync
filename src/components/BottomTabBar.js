/**
 * BottomTabBar — Home / Schedule / Clients / Message / Add tab row,
 * matching designs/day-calendar.png. The active tab (Schedule, by
 * default) gets a pill background behind the icon and colored text;
 * others stay plain gray. Reuses CalendarIcon for the Schedule glyph so
 * its active-orange coloring matches the CALENDAR VIEW switcher exactly.
 */
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CalendarIcon from './CalendarIcon';
import SALON_COLORS from '../constants/salonTheme';

const TABS = [
  { key: 'home', label: 'Home', glyph: '🏠' },
  { key: 'schedule', label: 'Schedule', glyph: null },
  { key: 'clients', label: 'Clients', glyph: '👥' },
  { key: 'message', label: 'Message', glyph: '💬' },
  { key: 'add', label: 'Add', glyph: '+' },
];

const BottomTabBar = ({ activeTab = 'schedule', onTabPress = () => {} }) => (
  <View style={styles.bar}>
    {TABS.map(tab => {
      const isActive = tab.key === activeTab;
      return (
        <TouchableOpacity
          key={tab.key}
          style={styles.tab}
          onPress={() => onTabPress(tab.key)}
          activeOpacity={0.7}
        >
          <View style={[styles.iconWrap, isActive && styles.iconWrapActive]}>
            {tab.glyph === null ? (
              <CalendarIcon size={18} color={isActive ? SALON_COLORS.settingsAccent : SALON_COLORS.textSecondary} />
            ) : (
              <Text style={[styles.glyph, isActive && styles.glyphActive]}>{tab.glyph}</Text>
            )}
          </View>
          <Text style={[styles.label, isActive && styles.labelActive]}>{tab.label}</Text>
        </TouchableOpacity>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: SALON_COLORS.background,
    borderTopWidth: 1,
    borderTopColor: SALON_COLORS.border,
    paddingTop: 10,
    paddingBottom: 10,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
  },
  iconWrap: {
    width: 44,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: {
    backgroundColor: SALON_COLORS.settingsAccentSoft,
  },
  glyph: {
    fontSize: 18,
    color: SALON_COLORS.textSecondary,
  },
  glyphActive: {
    color: SALON_COLORS.settingsAccent,
  },
  label: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '500',
    color: SALON_COLORS.textSecondary,
  },
  labelActive: {
    color: SALON_COLORS.settingsAccent,
    fontWeight: '700',
  },
});

export default BottomTabBar;
