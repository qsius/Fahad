import { View, Text } from 'react-native';
import { C, SERIF } from './theme';

// Heaviest weight per session, last 10 sessions
const heaviest = sets => Math.max(0, ...sets.map(x => num(x?.w)));
export const num = v => parseFloat(String(v ?? '').replace(',', '.')) || 0;

export default function Chart({ history = {}, value = heaviest, title = 'Heaviest weight per session (kg)' }) {
  const points = Object.keys(history).sort()
    .map(d => [d, value(history[d])])
    .filter(p => p[1] > 0)
    .slice(-10);
  if (!points.length) return null;
  const top = Math.max(...points.map(p => p[1]));
  return (
    <View style={{ marginTop: 12 }}>
      <Text style={{ color: C.faded, fontFamily: SERIF }}>{title}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 4, height: 120 }}>
        {points.map(([date, w]) => (
          <View key={date} style={{ width: '9%', alignItems: 'center' }}>
            <Text style={{ fontSize: 10, color: C.ink, fontFamily: SERIF }}>{w}</Text>
            <View style={{ width: '100%', height: 80 * w / top, backgroundColor: C.red }} />
            <Text style={{ fontSize: 9, color: C.faded, fontFamily: SERIF }}>{date.slice(5)}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
