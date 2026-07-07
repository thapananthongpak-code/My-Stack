import { LinearGradient } from 'expo-linear-gradient';
import { Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { BackHeader } from '@/components/back-header';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const HERO_HEIGHT = 180;

const CONTACTS = [
  {
    icon: 'envelope.fill' as const,
    label: 'Email',
    value: 'thapananthongpak@gmail.com',
    url: 'mailto:thapananthongpak@gmail.com',
    colors: ['#4FACFE', '#00F2FE'] as const,
  },
  {
    icon: 'phone.fill' as const,
    label: 'Phone',
    value: '+66 86 392 5137',
    url: 'tel:+66863925137',
    colors: ['#43E97B', '#38F9D7'] as const,
  },
];

export default function ContactScreen() {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#FF512F', '#F09819']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}>
        <View style={[styles.blob, styles.blobOne]} />
        <View style={[styles.blob, styles.blobTwo]} />
        <BackHeader title="Home" />
        <Animated.View entering={FadeInUp.delay(120).springify()} style={styles.heroTextWrap}>
          <ThemedText type="title" style={styles.heroTitle}>
            Contact
          </ThemedText>
        </Animated.View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {CONTACTS.map((item, i) => (
          <Animated.View key={item.label} entering={FadeInDown.delay(180 + i * 110).springify()}>
            <Pressable onPress={() => Linking.openURL(item.url)}>
              <ThemedView style={styles.card} lightColor="#F7F7FA" darkColor="#1E2022">
                <LinearGradient colors={item.colors} style={styles.iconWrap}>
                  <IconSymbol name={item.icon} size={20} color="#fff" />
                </LinearGradient>
                <ThemedView style={styles.cardText} lightColor="transparent" darkColor="transparent">
                  <ThemedText style={styles.label}>{item.label}</ThemedText>
                  <ThemedText style={styles.value}>{item.value}</ThemedText>
                </ThemedView>
                <ThemedText style={styles.chevron}>›</ThemedText>
              </ThemedView>
            </Pressable>
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  hero: {
    height: HERO_HEIGHT,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    paddingBottom: 28,
    paddingHorizontal: 24,
  },
  blob: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  blobOne: {
    width: 160,
    height: 160,
    top: -50,
    right: -30,
  },
  blobTwo: {
    width: 100,
    height: 100,
    bottom: -30,
    left: -20,
  },
  heroTextWrap: {
    marginTop: 'auto',
  },
  heroTitle: {
    color: '#fff',
  },
  scrollContent: {
    padding: 24,
    gap: 14,
    paddingTop: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 18,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: {
    flex: 1,
    gap: 2,
  },
  label: {
    fontSize: 13,
    opacity: 0.6,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
  },
  chevron: {
    fontSize: 22,
    opacity: 0.35,
  },
});
