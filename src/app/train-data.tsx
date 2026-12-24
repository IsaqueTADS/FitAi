import { router } from 'expo-router';
import { View } from 'react-native';

import { ScreenHeader, ScreenHeaderBack, ScreenHeaderTitle } from '@/components/screen-header';
import { ScreenError, ScreenLoading } from '@/components/screen-state';
import { TrainDataForm } from '@/components/train-data-form';
import { useTrainData } from '@/hooks/use-train-data';

export default function TrainDataScreen() {
  const { data: trainData, isPending, refetch } = useTrainData();

  return (
    <View className="flex-1 bg-background">
      <ScreenHeader>
        <ScreenHeaderBack onPress={() => router.back()} />
        <ScreenHeaderTitle>Dados físicos</ScreenHeaderTitle>
      </ScreenHeader>
      {trainData !== undefined && (
        <TrainDataForm trainData={trainData} onSaved={() => router.back()} />
      )}
      {trainData === undefined && isPending && <ScreenLoading />}
      {trainData === undefined && !isPending && (
        <ScreenError message="Não foi possível carregar seus dados." onRetry={refetch} />
      )}
    </View>
  );
}
