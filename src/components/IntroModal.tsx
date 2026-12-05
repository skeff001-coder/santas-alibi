import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../theme';

type Props = { visible: boolean; onClose: () => void };

const STEPS = [
  {
    emoji: '🔔',
    title: 'Pick a Santa visit',
    body: 'Choose a scenario like The Classic Visit or Chimney Chaos. Set the volume low and hide your phone near the tree.',
  },
  {
    emoji: '🎧',
    title: 'Play it after bedtime',
    body: 'Tap Play and let the sounds drift through the house. Santa has definitely just been.',
  },
  {
    emoji: '👣',
    title: 'Leave the evidence',
    body: 'Use Boot Print to stamp a sooty boot print onto a photo of the hearth or the floor. Show the kids in the morning!',
  },
];

export default function IntroModal({ visible, onClose }: Props) {
  const [i, setI] = useState(0);
  const step = STEPS[i];
  const last = i === STEPS.length - 1;

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.emoji}>{step.emoji}</Text>
          <Text style={styles.title}>{step.title}</Text>
          <Text style={styles.body}>{step.body}</Text>

          <View style={styles.dots}>
            {STEPS.map((_, n) => (
              <View key={n} style={[styles.dot, n === i && styles.dotOn]} />
            ))}
          </View>

          <Pressable style={styles.btn} onPress={() => (last ? onClose() : setI(i + 1))}>
            <Text style={styles.btnText}>{last ? "Let's go! 🎅" : 'Next'}</Text>
          </Pressable>
          {!last && (
            <Pressable onPress={onClose} style={{ paddingVertical: 12 }}>
              <Text style={{ color: colors.muted, fontWeight: '600' }}>Skip</Text>
            </Pressable>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', padding: 24 },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: 28,
    alignItems: 'center',
  },
  emoji: { fontSize: 56 },
  title: { color: colors.snow, fontSize: 24, fontWeight: '800', marginTop: 10, textAlign: 'center' },
  body: { color: colors.muted, fontSize: 16, lineHeight: 23, textAlign: 'center', marginTop: 10 },
  dots: { flexDirection: 'row', gap: 8, marginTop: 22 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.cardBorder },
  dotOn: { backgroundColor: colors.gold },
  btn: {
    marginTop: 22,
    backgroundColor: colors.red,
    borderRadius: radius.md,
    paddingVertical: 15,
    alignSelf: 'stretch',
    alignItems: 'center',
  },
  btnText: { color: 'white', fontWeight: '800', fontSize: 17 },
});
