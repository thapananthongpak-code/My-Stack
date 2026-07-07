import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const HERO_HEIGHT = 220;
const AVATAR_SIZE = 140;

const LINKS = [
  {
    href: '/education' as const,
    icon: 'graduationcap.fill' as const,
    label: 'Education',
    colors: ['#11998E', '#38EF7D'] as const,
  },
  {
    href: '/contact' as const,
    icon: 'envelope.fill' as const,
    label: 'Contact',
    colors: ['#FF512F', '#F09819'] as const,
  },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#667EEA', '#764BA2']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}>
        <View style={[styles.blob, styles.blobOne]} />
        <View style={[styles.blob, styles.blobTwo]} />
      </LinearGradient>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Animated.View entering={ZoomIn.delay(100).springify()} style={styles.avatarWrap}>
          <Image source={require('@/assets/images/profile.jpg')} style={styles.avatar} contentFit="cover" />
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(220).springify()}>
          <ThemedText type="title" style={styles.name}>
            Thapanan Thongpak
          </ThemedText>
          <ThemedText style={styles.studentId}>Student ID 6702041610177</ThemedText>
          <ThemedText style={styles.tagline}>
            Student at King Mongkut&apos;s University of Technology North Bangkok
          </ThemedText>
        </Animated.View>

        <View style={styles.links}>
          {LINKS.map((item, i) => (
            <Animated.View key={item.label} entering={FadeInDown.delay(320 + i * 90).springify()}>
              <Link href={item.href} asChild>
                <ThemedView style={styles.linkCard} lightColor="#F7F7FA" darkColor="#1E2022">
                  <LinearGradient colors={item.colors} style={styles.iconWrap}>
                    <IconSymbol name={item.icon} size={20} color="#fff" />
                  </LinearGradient>
                  <ThemedText style={styles.linkLabel}>{item.label}</ThemedText>
                  <ThemedText style={styles.chevron}>›</ThemedText>
                </ThemedView>
              </Link>
            </Animated.View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  hero: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: HERO_HEIGHT,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  blobOne: {
    width: 180,
    height: 180,
    top: -60,
    right: -40,
  },
  blobTwo: {
    width: 120,
    height: 120,
    bottom: -30,
    left: -30,
  },
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingBottom: 48,
    paddingTop: HERO_HEIGHT - AVATAR_SIZE / 2,
  },
  avatarWrap: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    padding: 5,
    backgroundColor: '#fff',
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 8,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: (AVATAR_SIZE - 10) / 2,
  },
  name: {
    textAlign: 'center',
  },
  studentId: {
    textAlign: 'center',
    opacity: 0.6,
    fontSize: 14,
    marginTop: 4,
  },
  tagline: {
    textAlign: 'center',
    opacity: 0.8,
    marginTop: 8,
    marginBottom: 28,
  },
  links: {
    width: '100%',
    gap: 14,
  },
  linkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
  chevron: {
    fontSize: 22,
    opacity: 0.35,
  },
});
