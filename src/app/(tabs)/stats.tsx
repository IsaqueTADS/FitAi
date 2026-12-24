import { CircleCheck, CirclePercent, Hourglass } from 'lucide-react-native';
import { RefreshControl, ScrollView, View } from 'react-native';

import { Logo } from '@/components/logo';
import { MonthsConsistency } from '@/components/months-consistency';
import { ScreenHeader } from '@/components/screen-header';
import { ScreenError, ScreenLoading } from '@/components/screen-state';
import { SectionTitle } from '@/components/section';
import {
  StatCard,
  StatCardContent,
  StatCardIcon,
  StatCardLabel,
  StatCardValue,
} from '@/components/stat-card';
import {
  StreakBanner,
  StreakBannerHeading,
  StreakBannerIcon,
  StreakBannerImage,
  StreakBannerLabel,
  StreakBannerValue,
} from '@/components/streak';
import { useRefresh } from '@/hooks/use-refresh';
import { useStats } from '@/hooks/use-stats';
import { useToday } from '@/hooks/use-today';
import { parseDateKey, toDateKey } from '@/lib/date';
import { formatCount, formatTotalTime } from '@/lib/format';

const PREVIOUS_MONTHS = 2;

function getStartOfPeriod(today: string) {
  const date = parseDateKey(today);

  return toDateKey(new Date(date.getFullYear(), date.getMonth() - PREVIOUS_MONTHS, 1));
}

export default function StatsScreen() {
  const today = useToday();
  const from = getStartOfPeriod(today);
  const { data: stats, isPending, refetch } = useStats({ from, to: today });
  const { isRefreshing, refresh } = useRefresh(refetch);

  return (
    <View className="flex-1 bg-background">
      <ScreenHeader>
        <Logo />
      </ScreenHeader>
      {stats && (
        <ScrollView
          contentContainerClassName="gap-5 px-5 pb-5"
          refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={refresh} />}
        >
          <StreakBanner className={stats.workoutStreak === 0 ? 'bg-muted-foreground' : undefined}>
            {stats.workoutStreak > 0 && (
              <StreakBannerImage source={require('@/assets/images/stats-banner.webp')} />
            )}
            <StreakBannerIcon />
            <StreakBannerHeading>
              <StreakBannerValue>{formatCount(stats.workoutStreak, 'dia', 'dias')}</StreakBannerValue>
              <StreakBannerLabel>Sequência Atual</StreakBannerLabel>
            </StreakBannerHeading>
          </StreakBanner>
          <View className="gap-3">
            <SectionTitle>Consistência</SectionTitle>
            <MonthsConsistency consistencyByDay={stats.consistencyByDay} from={from} today={today} />
            <View className="flex-row gap-3">
              <StatCard className="flex-1">
                <StatCardIcon as={CircleCheck} />
                <StatCardContent>
                  <StatCardValue>{stats.completedWorkoutsCount}</StatCardValue>
                  <StatCardLabel>Treinos Feitos</StatCardLabel>
                </StatCardContent>
              </StatCard>
              <StatCard className="flex-1">
                <StatCardIcon as={CirclePercent} />
                <StatCardContent>
                  <StatCardValue>{Math.round(stats.conclusionRate * 100)}%</StatCardValue>
                  <StatCardLabel>Taxa de conclusão</StatCardLabel>
                </StatCardContent>
              </StatCard>
            </View>
            <StatCard>
              <StatCardIcon as={Hourglass} />
              <StatCardContent>
                <StatCardValue>{formatTotalTime(stats.totalTimeInSeconds)}</StatCardValue>
                <StatCardLabel>Tempo Total</StatCardLabel>
              </StatCardContent>
            </StatCard>
          </View>
        </ScrollView>
      )}
      {!stats && isPending && <ScreenLoading />}
      {!stats && !isPending && (
        <ScreenError message="Não foi possível carregar sua evolução." onRetry={refetch} />
      )}
    </View>
  );
}
