/**
 * CalendarIcon — small outline calendar glyph (rounded body + two binder
 * rings) used by CalendarViewSwitcher. Drawn with plain Views rather than
 * an icon font/library, matching the rest of the app's icon approach.
 */
import React from 'react';
import { View } from 'react-native';

const CalendarIcon = ({ size = 16, color = '#1F1F1F' }) => {
  const ringTop = size * 0.18;

  return (
    <View style={{ width: size, height: size }}>
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: size * 0.2,
          width: Math.max(2, size * 0.12),
          height: size * 0.3,
          borderRadius: size * 0.06,
          backgroundColor: color,
        }}
      />
      <View
        style={{
          position: 'absolute',
          top: 0,
          right: size * 0.2,
          width: Math.max(2, size * 0.12),
          height: size * 0.3,
          borderRadius: size * 0.06,
          backgroundColor: color,
        }}
      />
      <View
        style={{
          position: 'absolute',
          top: ringTop,
          left: 0,
          right: 0,
          bottom: 0,
          borderWidth: Math.max(1.2, size * 0.09),
          borderColor: color,
          borderRadius: size * 0.2,
        }}
      >
        <View
          style={{
            marginTop: size * 0.22,
            height: Math.max(1, size * 0.08),
            backgroundColor: color,
          }}
        />
      </View>
    </View>
  );
};

export default CalendarIcon;
