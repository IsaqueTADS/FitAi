import { Link, router } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { FlatList, View } from 'react-native';

import { MenuItem, MenuItemChevron } from '@/components/menu';
import { ScreenHeader, ScreenHeaderBack, ScreenHeaderTitle } from '@/components/screen-header';
import { ScreenError, ScreenLoading } from '@/components/screen-state';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { useRefresh } from '@/hooks/use-refresh';
import { useWorkoutPlans, type WorkoutPlanListItem } from '@/hooks/use-workout-plans';
import { formatCount } from '@/lib/format';

export default function WorkoutPlansScreen() {
  const { data: workoutPlans, isPending, refetch } = useWorkoutPlans();
  const { isRefreshing, refresh } = useRefresh(refetch);

  return (
    <View className="flex-1 bg-background">
      <ScreenHeader>
        <ScreenHeaderBack onPress={() => router.back()} />
        <ScreenHeaderTitle>Meus planos</ScreenHeaderTitle>
      </ScreenHeader>
      {workoutPlans && (
        <FlatList
          data={workoutPlans}
          keyExtractor={({ id }) => id}
          renderItem={({ item }) => <WorkoutPlanItem workoutPlan={item} />}
          refreshing={isRefreshing}
          onRefresh={refresh}
          contentContainerClassName="gap-3 px-5 pt-3 pb-safe-offset-5"
          ListFooterComponent={<CreateWorkoutPlanButton />}
          ListFooterComponentClassName="items-center pt-3"
        />
      )}
      {!workoutPlans && isPending && <ScreenLoading />}
      {!workoutPlans && !isPending && (
        <ScreenError message="Não foi possível carregar seus planos." onRetry={refetch} />
      )}
    </View>
  );
}

function WorkoutPlanItem({ workoutPlan }: { workoutPlan: WorkoutPlanListItem }) {
  const { id, name, isActive, workoutDays } = workoutPlan;
  const trainingDaysCount = workoutDays.filter(({ isRest }) => !isRest).length;

  return (
    <Link
      asChild
      href={{ pathname: '/workout-plans/[workoutPlanId]', params: { workoutPlanId: id } }}
    >
      <MenuItem>
        <View className="flex-1 gap-1.5">
          <Text variant="label">{name}</Text>
          <Text variant="caption">
            {formatCount(trainingDaysCount, 'treino', 'treinos')} por semana
          </Text>
        </View>
        {isActive && (
          <Badge className="self-center">
            <Text>Ativo</Text>
          </Badge>
        )}
        <MenuItemChevron />
      </MenuItem>
    </Link>
  );
}

function CreateWorkoutPlanButton() {
  return (
    <Link
      asChild
      href={{ pathname: '/chat', params: { message: 'Quero criar um novo plano de treino' } }}
    >
      <Button variant="outline">
        <Icon as={Plus} />
        <Text>Criar novo plano com a IA</Text>
      </Button>
    </Link>
  );
}
