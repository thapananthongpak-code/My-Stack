import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { BackHeader } from '@/components/back-header';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const HERO_HEIGHT = 180;

const EDUCATION = [
  {
    school: 'King Mongkut’s University of Technology North Bangkok',
    period: 'Current',
    detail: 'Bachelor’s degree',
    colors: ['#4FACFE', '#00F2FE'] as const,
  },
  {
    school: 'Yothinburana School',
    period: 'Mathayom 1–6 (Grades 7–12)',
    detail: 'Secondary education',
    colors: ['#FDC830', '#F37335'] as const,
  },
];

export default function EducationScreen() {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#11998E', '#38EF7D']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}>
        <View style={[styles.blob, styles.blobOne]} />
        <View style={[styles.blob, styles.blobTwo]} />
        <BackHeader title="Home" />
        <Animated.View entering={FadeInUp.delay(120).springify()} style={styles.heroTextWrap}>
          <ThemedText type="title" style={styles.heroTitle}>
            Education
          </ThemedText>
        </Animated.View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {EDUCATION.map((item, i) => (
          <Animated.View key={item.school} entering={FadeInDown.delay(180 + i * 110).springify()}>
            <ThemedView style={styles.card} lightColor="#F7F7FA" darkColor="#1E2022">
              <LinearGradient colors={item.colors} style={styles.iconWrap}>
                <IconSymbol name="graduationcap.fill" size={20} color="#fff" />
              </LinearGradient>
              <ThemedView style={styles.cardText} lightColor="transparent" darkColor="transparent">
                <ThemedText style={styles.school}>{item.school}</ThemedText>
                <ThemedText style={styles.period}>{item.period}</ThemedText>
                <ThemedText style={styles.detail}>{item.detail}</ThemedText>
              </ThemedView>
            </ThemedView>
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
    alignItems: 'flex-start',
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
  school: {
    fontSize: 16,
    fontWeight: '600',
  },
  period: {
    fontSize: 14,
    opacity: 0.7,
  },
  detail: {
    fontSize: 13,
    opacity: 0.5,
    marginTop: 2,
  },
});
