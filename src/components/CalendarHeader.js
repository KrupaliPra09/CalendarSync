/**
 * CalendarHeader — top white card: salon picker + notification bell
 * (with unread dot) + avatar on one row, "Schedule" title beneath.
 */
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import SALON_COLORS from '../constants/salonTheme';

const CalendarHeader = ({
  salonName = 'Salon Soho',
  title = 'Schedule',
  hasNotification = true,
  userInitials = 'SJ',
  onSalonPress = () => {},
  onNotificationPress = () => {},
  onAvatarPress = () => {},
  onSettingsPress,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <TouchableOpacity style={styles.salonButton} onPress={onSalonPress} activeOpacity={0.7}>
          <Text style={styles.salonText} numberOfLines={1}>
            {salonName}
          </Text>
          <Text style={styles.chevron}>⌄</Text>
        </TouchableOpacity>

        <View style={styles.rightIcons}>
          {onSettingsPress && (
            <TouchableOpacity style={styles.iconButton} onPress={onSettingsPress} activeOpacity={0.7}>
              <Text style={styles.settingsIcon}>⚙</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.iconButton} onPress={onNotificationPress} activeOpacity={0.7}>
            <Text style={styles.bellIcon}>🔔</Text>
            {hasNotification && <View style={styles.badgeDot} />}
          </TouchableOpacity>

          <TouchableOpacity style={styles.avatar} onPress={onAvatarPress} activeOpacity={0.7}>
            <Text style={styles.avatarText}>{userInitials}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: SALON_COLORS.background,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingTop: 12,
    paddingBottom: 14,
    paddingHorizontal: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    zIndex: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  salonButton: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  salonText: {
    fontSize: 16,
    fontWeight: '700',
    color: SALON_COLORS.textPrimary,
    marginRight: 4,
  },
  chevron: {
    fontSize: 14,
    color: SALON_COLORS.textPrimary,
  },
  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  bellIcon: {
    fontSize: 19,
  },
  settingsIcon: {
    fontSize: 19,
    color: SALON_COLORS.textPrimary,
  },
  badgeDot: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: SALON_COLORS.notificationDot,
    borderWidth: 1,
    borderColor: SALON_COLORS.background,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: SALON_COLORS.avatarBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: SALON_COLORS.textPrimary,
    marginTop: 10,
  },
});

export default CalendarHeader;
