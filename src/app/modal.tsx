import { Link } from 'expo-router';
import { Text, View } from 'react-native';

export default function ModalScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-surface p-5 dark:bg-surface-dark">
      <Text className="text-[32px] font-bold leading-[32px] text-ink dark:text-ink-dark">
        This is a modal
      </Text>
      <Link href="/" dismissTo className="mt-[15px] py-[15px]">
        <Text className="text-base leading-[30px] text-tint dark:text-tint-dark">
          Go to home screen
        </Text>
      </Link>
    </View>
  );
}
