import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';

import { IconSymbol } from '@/components/ui/icon-symbol';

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
    <View className="flex-1">
      <LinearGradient
        colors={['#667EEA', '#764BA2']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ height: HERO_HEIGHT }}
        className="absolute top-0 left-0 right-0 overflow-hidden rounded-b-[36px]">
        <View className="absolute -top-[60px] -right-10 h-[180px] w-[180px] rounded-full bg-white/10" />
        <View className="absolute -bottom-[30px] -left-[30px] h-[120px] w-[120px] rounded-full bg-white/10" />
      </LinearGradient>

      <ScrollView
        contentContainerStyle={{ paddingTop: HERO_HEIGHT - AVATAR_SIZE / 2 }}
        contentContainerClassName="items-center px-7 pb-12"
        showsVerticalScrollIndicator={false}>
        <Animated.View entering={ZoomIn.delay(100).springify()}>
          <View
            className="mb-[18px] h-[140px] w-[140px] rounded-full bg-white p-[5px] shadow-lg"
            style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.18, shadowRadius: 16, elevation: 8 }}>
            <Image
              source={require('@/assets/images/profile.jpg')}
              style={{ width: '100%', height: '100%', borderRadius: (AVATAR_SIZE - 10) / 2 }}
              contentFit="cover"
            />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(220).springify()}>
          <Text className="text-center text-[32px] font-bold leading-[32px] text-ink dark:text-ink-dark">
            Thapanan Thongpak
          </Text>
          <Text className="mt-1 text-center text-sm text-ink/60 dark:text-ink-dark/60">
            Student ID 6702041610177
          </Text>
          <Text className="mb-7 mt-2 text-center text-base leading-6 text-ink/80 dark:text-ink-dark/80">
            Student at King Mongkut&apos;s University of Technology North Bangkok
          </Text>
        </Animated.View>

        <View className="w-full gap-3.5">
          {LINKS.map((item, i) => (
            <Animated.View key={item.label} entering={FadeInDown.delay(320 + i * 90).springify()}>
              <Link href={item.href} asChild>
                <View
                  className="flex-row items-center gap-3.5 rounded-[18px] bg-card px-[18px] py-4 shadow-sm dark:bg-card-dark"
                  style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 10, elevation: 2 }}>
                  <LinearGradient colors={item.colors} className="h-10 w-10 items-center justify-center rounded-[14px]">
                    <IconSymbol name={item.icon} size={20} color="#fff" />
                  </LinearGradient>
                  <Text className="flex-1 text-base font-semibold text-ink dark:text-ink-dark">{item.label}</Text>
                  <Text className="text-[22px] text-ink/35 dark:text-ink-dark/35">›</Text>
                </View>
              </Link>
            </Animated.View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
