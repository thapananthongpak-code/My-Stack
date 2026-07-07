import { router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';

export function BackHeader({ title }: { title: string }) {
  const insets = useSafeAreaInsets();

  return (
    <Pressable
      onPress={() => router.replace('/')}
      style={[styles.button, { top: insets.top + 8 }]}
      hitSlop={12}>
      <ThemedText style={styles.chevron} lightColor="#fff" darkColor="#fff">
        ‹
      </ThemedText>
      <ThemedText style={styles.label} lightColor="#fff" darkColor="#fff">
        {title}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    left: 16,
    zIndex: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  chevron: {
    fontSize: 22,
    lineHeight: 22,
    fontWeight: '600',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
});
