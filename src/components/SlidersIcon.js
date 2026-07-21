/**
 * SlidersIcon — three vertical filter/equalizer bars with offset knobs,
 * used inside FilterPillButton. Plain-View glyph, same approach as
 * CalendarIcon (no icon font/library dependency).
 */
import React from 'react';
import { View } from 'react-native';

const KNOB_OFFSETS = [0.2, 0.6, 0.4];

const SlidersIcon = ({ size = 14, color = '#1F1F1F' }) => (
  <View style={{ width: size, height: size, flexDirection: 'row', justifyContent: 'space-between' }}>
    {KNOB_OFFSETS.map((offset, index) => (
      <View
        key={index}
        style={{ width: Math.max(1.2, size * 0.1), height: size, backgroundColor: color, borderRadius: 1 }}
      >
        <View
          style={{
            position: 'absolute',
            top: size * offset - size * 0.14,
            left: -size * 0.2,
            width: size * 0.4,
            height: size * 0.28,
            borderRadius: size * 0.14,
            backgroundColor: color,
          }}
        />
      </View>
    ))}
  </View>
);

export default SlidersIcon;
