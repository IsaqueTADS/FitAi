import { BicepsFlexed, Ruler, User, Weight, type LucideIcon } from 'lucide-react-native';
import { View } from 'react-native';

import {
  StatCard,
  StatCardContent,
  StatCardIcon,
  StatCardLabel,
  StatCardValue,
} from '@/components/stat-card';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Text } from '@/components/ui/text';
import { useTrainData, type TrainData } from '@/hooks/use-train-data';

type Stat = { icon: LucideIcon; label: string; format: (trainData: TrainData) => string };

const EMPTY_VALUE = '-';

const weightFormatter = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });

const STATS: Stat[] = [
  {
    icon: Weight,
    label: 'Kg',
    format: ({ weightInGrams }) => weightFormatter.format(weightInGrams / 1000),
  },
  {
    icon: Ruler,
    label: 'Cm',
    format: ({ heightInCentimeters }) => String(heightInCentimeters),
  },
  {
    icon: BicepsFlexed,
    label: 'Gc',
    format: ({ bodyFatPercentage }) => `${bodyFatPercentage}%`,
  },
  {
    icon: User,
    label: 'Anos',
    format: ({ age }) => String(age),
  },
];

function TrainDataStats() {
  const { data, isPending, refetch } = useTrainData();

  if (data !== undefined) {
    return <TrainDataGrid trainData={data} />;
  }

  if (isPending) {
    return (
      <View className="min-h-80 items-center justify-center">
        <Spinner size="large" />
      </View>
    );
  }

  return (
    <View className="min-h-80 items-center justify-center gap-5">
      <Text accessibilityRole="alert" className="text-center text-muted-foreground">
        Não foi possível carregar seus dados.
      </Text>
      <Button variant="outline" onPress={() => refetch()}>
        <Text>Tentar novamente</Text>
      </Button>
    </View>
  );
}

function TrainDataGrid({ trainData }: { trainData: TrainData | null }) {
  return (
    <View className="gap-3">
      <View className="flex-row flex-wrap gap-3">
        {STATS.map(({ icon, label, format }) => (
          <StatCard key={label} className="min-w-[40%] flex-1">
            <StatCardIcon as={icon} />
            <StatCardContent>
              <StatCardValue>{trainData ? format(trainData) : EMPTY_VALUE}</StatCardValue>
              <StatCardLabel className="uppercase">{label}</StatCardLabel>
            </StatCardContent>
          </StatCard>
        ))}
      </View>
      {!trainData && (
        <Text className="text-center text-muted-foreground">
          Você ainda não preencheu seus dados físicos.
        </Text>
      )}
    </View>
  );
}

export { TrainDataStats };
