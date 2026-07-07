import { LinearGradient } from 'expo-linear-gradient';
import { Linking, Pressable, ScrollView, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { BackHeader } from '@/components/back-header';
import { IconSymbol } from '@/components/ui/icon-symbol';

const HERO_HEIGHT = 180;

const CONTACTS = [
  {
    icon: 'envelope.fill' as const,
    label: 'Email',
    value: 'your.name@example.com',
    url: 'mailto:your.name@example.com',
    colors: ['#4FACFE', '#00F2FE'] as const,
  },
  {
    icon: 'phone.fill' as const,
    label: 'Phone',
    value: '+66 12 345 6789',
    url: 'tel:+66123456789',
    colors: ['#43E97B', '#38F9D7'] as const,
  },
];

export default function ContactScreen() {
  return (
    <View className="flex-1">
      <LinearGradient
        colors={['#FF512F', '#F09819']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ height: HERO_HEIGHT }}
        className="justify-end overflow-hidden rounded-b-[36px] px-6 pb-7">
        <View className="absolute -top-[50px] -right-[30px] h-40 w-40 rounded-full bg-white/10" />
        <View className="absolute -bottom-[30px] -left-5 h-[100px] w-[100px] rounded-full bg-white/10" />
        <BackHeader title="Home" />
        <Animated.View entering={FadeInUp.delay(120).springify()}>
          <Text className="text-[32px] font-bold leading-[32px] text-white">Contact</Text>
        </Animated.View>
      </LinearGradient>

      <ScrollView contentContainerClassName="gap-3.5 p-6" showsVerticalScrollIndicator={false}>
        {CONTACTS.map((item, i) => (
          <Animated.View key={item.label} entering={FadeInDown.delay(180 + i * 110).springify()}>
            <Pressable onPress={() => Linking.openURL(item.url)}>
              <View
                className="flex-row items-center gap-3.5 rounded-[18px] bg-card p-[18px] shadow-sm dark:bg-card-dark"
                style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 10, elevation: 2 }}>
                <LinearGradient colors={item.colors} className="h-9 w-9 items-center justify-center rounded-[14px]">
                  <IconSymbol name={item.icon} size={20} color="#fff" />
                </LinearGradient>
                <View className="flex-1 gap-0.5">
                  <Text className="text-[13px] text-ink/60 dark:text-ink-dark/60">{item.label}</Text>
                  <Text className="text-base font-semibold text-ink dark:text-ink-dark">{item.value}</Text>
                </View>
                <Text className="text-[22px] text-ink/35 dark:text-ink-dark/35">›</Text>
              </View>
            </Pressable>
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );
}
