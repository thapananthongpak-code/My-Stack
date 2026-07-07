import { router } from 'expo-router';
import { Pressable, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function BackHeader({ title }: { title: string }) {
  const insets = useSafeAreaInsets();

  return (
    <Pressable
      onPress={() => router.replace('/')}
      className="absolute left-4 z-10 flex-row items-center gap-0.5 rounded-full bg-white/35 px-2.5 py-1.5"
      style={{ top: insets.top + 8 }}
      hitSlop={12}>
      <Text className="text-[22px] leading-[22px] font-semibold text-white">‹</Text>
      <Text className="text-base font-semibold text-white">{title}</Text>
    </Pressable>
  );
}
