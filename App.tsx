import React, { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AlibiScreen from './src/screens/AlibiScreen';
import BootPrintScreen from './src/screens/BootPrintScreen';
import ProModal from './src/components/ProModal';
import Snow from './src/components/Snow';
import IntroModal from './src/components/IntroModal';
import { buyTip, getTipProduct, initPurchases } from './src/purchases';
import { colors } from './src/theme';

type Tab = 'alibi' | 'evidence';

export default function App() {
  const [tab, setTab] = useState<Tab>('alibi');
  const [isPro, setIsPro] = useState(false);
  const [showPro, setShowPro] = useState(false);
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('intro_seen')
      .then((v) => {
        if (!v) setShowIntro(true);
      })
      .catch(() => {});
  }, []);

  const closeIntro = () => {
    setShowIntro(false);
    AsyncStorage.setItem('intro_seen', '1').catch(() => {});
  };

  const onTip = async () => {
    try {
      const product = await getTipProduct();
      if (!product) {
        Alert.alert('Thank you!', 'Santa appreciates the thought. The mince pie jar is not available right now.');
        return;
      }
      const ok = await buyTip(product);
      if (ok) Alert.alert('Thank you! 🥧', 'Santa has eaten the mince pie. Merry Christmas!');
    } catch (e) {
      Alert.alert('Could not complete', 'Please try again in a moment.');
    }
  };

  useEffect(() => {
    initPurchases()
      .then(setIsPro)
      .catch(() => {});
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <LinearGradient colors={[colors.bgDeep, colors.bg, '#14204A']} style={StyleSheet.absoluteFill} />
      <Snow />
      <SafeAreaView style={styles.safe}>
        <View style={styles.body}>
          {tab === 'alibi' ? (
            <AlibiScreen isPro={isPro} onNeedPro={() => setShowPro(true)} />
          ) : (
            <BootPrintScreen isPro={isPro} onNeedPro={() => setShowPro(true)} />
          )}
        </View>

        <View style={styles.tabs}>
          <TabButton label="Alibi" emoji="🔔" active={tab === 'alibi'} onPress={() => setTab('alibi')} />
          <TabButton label="Boot Print" emoji="👣" active={tab === 'evidence'} onPress={() => setTab('evidence')} />
          {!isPro && <TabButton label="Pro" emoji="⭐️" active={false} onPress={() => setShowPro(true)} />}
          <TabButton label="Mince pie" emoji="🥧" active={false} onPress={onTip} />
        </View>
      </SafeAreaView>

      <IntroModal visible={showIntro} onClose={closeIntro} />

      <ProModal
        visible={showPro}
        onClose={() => setShowPro(false)}
        onUnlocked={() => {
          setIsPro(true);
          setShowPro(false);
        }}
      />
    </SafeAreaProvider>
  );
}

function TabButton({ label, emoji, active, onPress }: { label: string; emoji: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.tab}>
      <Text style={{ fontSize: 22, opacity: active ? 1 : 0.55 }}>{emoji}</Text>
      <Text style={[styles.tabLabel, active && { color: colors.gold }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  body: { flex: 1 },
  tabs: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
    backgroundColor: 'rgba(11,16,38,0.92)',
    paddingTop: 8,
    paddingBottom: 4,
  },
  tab: { flex: 1, alignItems: 'center' },
  tabLabel: { color: colors.muted, fontSize: 12, marginTop: 2, fontWeight: '600' },
});
