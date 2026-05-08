/**
 * ScreenHeader — gradient-style header used at the top of each screen.
 * Plain View + colors (no extra deps) so the app stays light.
 */
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import COLORS from '../constants/colors';

const ScreenHeader = ({
  title,
  subtitle,
  onMenuPress,
  onSearchPress,
  onTodayPress,
  onProfilePress,
  todayDate = new Date().getDate(),
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <TouchableOpacity onPress={onMenuPress} style={styles.iconBtn}>
          <Text style={styles.menuIcon}>≡</Text>
        </TouchableOpacity>
        <View style={styles.titleWrapper}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.chevron}>▾</Text>
        </View>
      </View>

      <View style={styles.right}>
        <TouchableOpacity onPress={onSearchPress} style={styles.iconBtn}>
          <Text style={styles.icon}>🔍</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onTodayPress} style={styles.todayBtn}>
          <View style={styles.calendarIcon}>
            <Text style={styles.todayText}>{todayDate}</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => {}} style={styles.iconBtn}>
          <Text style={styles.icon}>✓</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onProfilePress} style={styles.profileBtn}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>K</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F8F9FD',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 16,
  },
  title: {
    fontSize: 20,
    color: '#444746',
    fontWeight: '400',
  },
  chevron: {
    fontSize: 12,
    color: '#444746',
    marginLeft: 4,
    marginTop: 2,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcon: {
    fontSize: 24,
    color: '#444746',
  },
  icon: {
    fontSize: 18,
    color: '#444746',
  },
  todayBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  calendarIcon: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#444746',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  todayText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#444746',
  },
  profileBtn: {
    marginLeft: 4,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#5B5FEF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default ScreenHeader;
