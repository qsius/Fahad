// GIFs from ExerciseDB by AscendAPI (personal, non-commercial use)
import { useEffect, useState } from 'react';
import { Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { C, SERIF } from './theme';

const API = 'https://oss.exercisedb.dev/api/v1/exercises/search?search=';

export default function Gif({ name }) {
  const [list, setList] = useState(null);
  const [pick, setPick] = useState(0);
  const [tries, setTries] = useState(0);
  const query = name.replace(/\(.*\)/, '').trim().toLowerCase();

  useEffect(() => {
    setList(null);
    AsyncStorage.getItem('gif:' + name).then(v => setPick(Number(v) || 0)).catch(() => {});
    fetch(API + encodeURIComponent(query))
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(j => setList(j.data.filter(x => x.gifUrl)))
      .catch(() => setList(false));
  }, [name, tries]);

  if (list === null) return <Text style={{ color: C.faded, fontFamily: SERIF }}>Loading GIF…</Text>;
  if (!list || !list.length) {
    return <Pressable onPress={() => setTries(tries + 1)}><Text style={{ color: C.faded, fontFamily: SERIF }}>No GIF loaded. Tap to retry.</Text></Pressable>;
  }
  const item = list[pick % list.length];
  const next = () => {
    const n = (pick + 1) % list.length;
    setPick(n);
    AsyncStorage.setItem('gif:' + name, String(n)).catch(() => {});
  };
  return (
    <Pressable onPress={next}>
      <Image source={item.gifUrl} style={{ width: '100%', height: 220, marginTop: 8, borderWidth: 1, borderColor: C.ink, backgroundColor: '#fff' }} contentFit="contain" />
      <Text style={{ color: C.faded, fontFamily: SERIF, fontStyle: 'italic' }}>{item.name}. Wrong exercise? Tap for another. Source: ExerciseDB by AscendAPI.</Text>
    </Pressable>
  );
}
