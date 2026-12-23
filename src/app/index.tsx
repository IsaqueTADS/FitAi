import { Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center gap-2 bg-primary px-5">
      <Text className="font-display text-3xl uppercase text-primary-foreground">Fit.ai</Text>
      <Text className="font-sans text-sm text-primary-foreground/70">Bora treinar hoje?</Text>
    </View>
  );
}
