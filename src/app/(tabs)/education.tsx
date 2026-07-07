import { LinearGradient } from 'expo-linear-gradient';
import type { Href } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { BackHeader } from '@/components/back-header';
import { ExternalLink } from '@/components/external-link';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';

const HERO_HEIGHT = 180;

const EDUCATION = [
  {
    school: 'King Mongkut’s University of Technology North Bangkok',
    period: 'Current',
    detail: 'Bachelor’s degree',
    website: 'https://www.kmutnb.ac.th/faculty-and-agencies/bangkok.aspx',
    colors: ['#4FACFE', '#00F2FE'] as const,
  },
  {
    school: 'Yothinburana School',
    period: 'Mathayom 1–6 (Grades 7–12)',
    detail: 'Secondary education',
    website: 'http://www2.yothinburana.ac.th',
    colors: ['#FDC830', '#F37335'] as const,
  },
];

export default function EducationScreen() {
  const tint = useColorScheme() === 'dark' ? '#fff' : '#0a7ea4';

  return (
    <View className="flex-1">
      <LinearGradient
        colors={['#11998E', '#38EF7D']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ height: HERO_HEIGHT }}
        className="justify-end overflow-hidden rounded-b-[36px] px-6 pb-7">
        <View className="absolute -top-[50px] -right-[30px] h-40 w-40 rounded-full bg-white/10" />
        <View className="absolute -bottom-[30px] -left-5 h-[100px] w-[100px] rounded-full bg-white/10" />
        <BackHeader title="Home" />
        <Animated.View entering={FadeInUp.delay(120).springify()}>
          <Text className="text-[32px] font-bold leading-[32px] text-white">Education</Text>
        </Animated.View>
      </LinearGradient>

      <ScrollView contentContainerClassName="gap-3.5 p-6" showsVerticalScrollIndicator={false}>
        {EDUCATION.map((item, i) => (
          <Animated.View key={item.school} entering={FadeInDown.delay(180 + i * 110).springify()}>
            <ExternalLink href={item.website as Href & string} asChild>
              <View
                className="gap-3 rounded-[18px] bg-card p-[18px] shadow-sm dark:bg-card-dark"
                style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 10, elevation: 2 }}>
                <View className="flex-row items-start gap-3.5">
                  <LinearGradient colors={item.colors} className="h-9 w-9 items-center justify-center rounded-[14px]">
                    <IconSymbol name="graduationcap.fill" size={20} color="#fff" />
                  </LinearGradient>
                  <View className="flex-1 gap-0.5">
                    <Text className="text-base font-semibold text-ink dark:text-ink-dark">{item.school}</Text>
                    <Text className="text-sm text-ink/70 dark:text-ink-dark/70">{item.period}</Text>
                    <Text className="mt-0.5 text-[13px] text-ink/50 dark:text-ink-dark/50">{item.detail}</Text>
                  </View>
                </View>
                <View className="flex-row items-center gap-1.5 self-start rounded-full bg-tint/10 px-3 py-1.5 dark:bg-tint-dark/10">
                  <IconSymbol name="arrow.up.forward.square" size={13} color={tint} />
                  <Text className="text-xs font-semibold text-tint dark:text-tint-dark">Visit website</Text>
                </View>
              </View>
            </ExternalLink>
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );
}
