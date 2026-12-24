import { Link } from 'expo-router';
import { ClipboardList, SquarePen } from 'lucide-react-native';
import { ScrollView, View } from 'react-native';

import { Logo } from '@/components/logo';
import { MenuItem, MenuItemChevron, MenuItemIcon, MenuItemLabel } from '@/components/menu';
import {
  ProfileHeader,
  ProfileHeaderContent,
  ProfileHeaderDescription,
  ProfileHeaderName,
} from '@/components/profile-header';
import { ScreenHeader } from '@/components/screen-header';
import { SignOutButton } from '@/components/sign-out-button';
import { TrainDataStats } from '@/components/train-data-stats';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useSession } from '@/hooks/use-session';
import { useWorkoutPlans } from '@/hooks/use-workout-plans';

export default function ProfileScreen() {
  const { user } = useSession();
  const { data: workoutPlans } = useWorkoutPlans();

  if (!user) {
    return null;
  }

  const activePlan = workoutPlans?.find((plan) => plan.isActive);

  return (
    <View className="flex-1 bg-background">
      <ScreenHeader>
        <Logo />
      </ScreenHeader>
      <ScrollView contentContainerClassName="gap-5 px-5 pt-5 pb-5">
        <ProfileHeader>
          <Avatar>
            {user.image && <AvatarImage source={user.image} />}
            <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <ProfileHeaderContent>
            <ProfileHeaderName>{user.name}</ProfileHeaderName>
            <ProfileHeaderDescription numberOfLines={1}>
              {activePlan?.name ?? ' '}
            </ProfileHeaderDescription>
          </ProfileHeaderContent>
        </ProfileHeader>
        <TrainDataStats />
        <View className="gap-3">
          <Link href="/train-data" asChild>
            <MenuItem>
              <MenuItemIcon as={SquarePen} />
              <MenuItemLabel>Editar dados físicos</MenuItemLabel>
              <MenuItemChevron />
            </MenuItem>
          </Link>
          <Link href="/workout-plans" asChild>
            <MenuItem>
              <MenuItemIcon as={ClipboardList} />
              <MenuItemLabel>Meus planos de treino</MenuItemLabel>
              <MenuItemChevron />
            </MenuItem>
          </Link>
        </View>
        <SignOutButton />
      </ScrollView>
    </View>
  );
}
