import type { LucideIcon, LucideProps } from 'lucide-react-native';
import { use } from 'react';
import { withUniwind } from 'uniwind';

import { TextClassContext } from '@/components/ui/text';
import { cn } from '@/lib/utils';

type IconBaseProps = LucideProps & { as: LucideIcon };

function IconBase({ as: Component, ...props }: IconBaseProps) {
  return <Component {...props} />;
}

const StyledIcon = withUniwind(IconBase, {
  size: { fromClassName: 'className', styleProperty: 'width' },
  color: { fromClassName: 'className', styleProperty: 'color' },
});

type IconProps = Omit<IconBaseProps, 'size' | 'color' | 'className'> & { className?: string };

function Icon({ className, ...props }: IconProps) {
  const inheritedClassName = use(TextClassContext);

  return (
    <StyledIcon className={cn('size-5 text-foreground', inheritedClassName, className)} {...props} />
  );
}

export { Icon, type IconProps };
