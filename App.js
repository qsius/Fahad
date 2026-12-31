import { useEffect, useState } from 'react';
import { Text, View, ScrollView, TextInput, Pressable, StyleSheet, KeyboardAvoidingView } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Gif from './Gif';
import Chart, { num } from './Chart';
import { C, SCRIPT, SERIF } from './theme';
import { DAYS } from './routine';

const today = () => new Date().toLocaleDateString('en-CA');

export default function App() {
  const [day, setDay] = useState(Object.keys(DAYS)[0]);
  const [log, setLog] = useState(null);
  const [error, setError] = useState('');
  const [overall, setOverall] = useState(false);
  const [every, setEvery] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('log')
      .then(v => setLog(v ? JSON.parse(v) : {}))
      .catch(() => setError('Could not load your log. Close and reopen the app.'));
  }, []);

  const update = (id, i, key, value) => {
    const sets = [...(log[id]?.[today()] ?? [])];
    sets[i] = { ...sets[i], [key]: value };
    const next = { ...log, [id]: { ...log[id], [today()]: sets } };
    setLog(next);
    AsyncStorage.setItem('log', JSON.stringify(next)).catch(() => setError('Could not save your last entry.'));
  };

  const all = {};
  Object.values(log ?? {}).forEach(days =>
    Object.entries(days).forEach(([d, sets]) => { all[d] = [...(all[d] ?? []), ...sets]; }));
  const volume = sets => Math.round(sets.reduce((t, x) => t + num(x?.w) * num(x?.r), 0));

  return (
    <SafeAreaProvider>
      <SafeAreaView style={s.screen}>
        <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
          <View style={s.tabs}>
            {Object.keys(DAYS).map(d => (
              <Pressable key={d} onPress={() => setDay(d)} style={[s.tab, d === day && s.on]}>
                <Text style={[s.tabText, d === day && { color: C.paper }]}>{d}</Text>
              </Pressable>
            ))}
          </View>
          <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
            {!!error && <Text style={s.error}>{error}</Text>}
            <Pressable onPress={() => setOverall(!overall)} style={s.button}>
              <Text style={s.buttonText}>{overall ? 'Hide overall progress' : 'Show overall progress'}</Text>
            </Pressable>
            {overall && (Object.values(all).some(x => volume(x) > 0)
              ? <Chart history={all} value={volume} title="Total lifted per day (kg × reps)" />
              : <Text style={s.dim}>Log weight and reps to see your chart.</Text>)}
            <Pressable onPress={() => setEvery(!every)} style={s.button}>
              <Text style={s.buttonText}>{every ? 'Hide all exercise charts' : 'Show all exercise charts'}</Text>
            </Pressable>
            {every && log && Object.values(DAYS).flat().map(e => (
              <View key={e.id}>
                <Text style={s.name}>{e.name}</Text>
                {Object.values(log[e.id] ?? {}).some(sets => sets.some(x => num(x?.w) > 0))
                  ? <Chart history={log[e.id]} />
                  : <Text style={s.dim}>No weight logged yet.</Text>}
              </View>
            ))}
            {log && DAYS[day].map(e => {
              const past = Object.keys(log[e.id] ?? {}).filter(d => d < today()).sort().pop();
              return (
                <View key={e.id} style={s.block}>
                  <Text style={s.name}>{e.name}</Text>
                  <Text style={s.dim}>{e.sets} sets of {e.reps}. {e.proven ? 'Research supports this pick.' : 'No proven difference.'}</Text>
                  <Gif name={e.name} />
                  {Array.from({ length: e.sets }, (_, i) => {
                    const now = log[e.id]?.[today()]?.[i];
                    const last = past && log[e.id][past][i];
                    return (
                      <View key={i} style={s.row}>
                        <Text style={s.num}>{i + 1}</Text>
                        {['w', 'r'].map(k => (
                          <TextInput key={k} style={s.input} keyboardType="decimal-pad"
                            value={now?.[k] ?? ''} onChangeText={v => update(e.id, i, k, v)}
                            placeholderTextColor="#9a8568"
                            placeholder={last?.[k] ?? (k === 'w' ? 'kg' : 'reps')} />
                        ))}
                      </View>
                    );
                  })}
                  <Chart history={log[e.id]} />
                </View>
              );
            })}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.paper },
  tabs: { flexDirection: 'row', gap: 6, paddingHorizontal: 16, paddingTop: 8 },
  tab: { flex: 1, paddingVertical: 8, borderBottomWidth: 2, borderColor: C.ink, alignItems: 'center', justifyContent: 'center' },
  on: { backgroundColor: C.ink },
  tabText: { fontFamily: SCRIPT, fontSize: 17, fontWeight: '700', color: C.ink, textAlign: 'center' },
  button: { marginTop: 12, padding: 10, borderWidth: 1, borderColor: C.ink, alignItems: 'center' },
  buttonText: { fontFamily: SERIF, fontSize: 17, color: C.ink },
  block: { marginTop: 24, padding: 12, backgroundColor: C.plate, borderWidth: 1, borderColor: C.faded },
  name: { fontFamily: SCRIPT, fontSize: 28, fontWeight: '700', color: C.ink, borderBottomWidth: 1, borderColor: C.faded },
  dim: { fontFamily: SERIF, color: C.faded, marginTop: 4 },
  error: { fontFamily: SERIF, color: C.red, marginTop: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  num: { width: 20, fontFamily: SERIF, color: C.faded },
  input: { flex: 1, borderBottomWidth: 1, borderColor: C.ink, padding: 8, fontSize: 19, fontFamily: SERIF, color: C.ink },
});
