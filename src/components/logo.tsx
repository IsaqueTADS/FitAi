import { cva, type VariantProps } from 'class-variance-authority';
import Svg, { Path, type SvgProps } from 'react-native-svg';
import { withUniwind } from 'uniwind';

import { cn } from '@/lib/utils';

const LOGO_WIDTH = 84.6254;
const LOGO_HEIGHT = 38.4066;

const LOGO_PATHS = [
  'M0 38.4066V0H15.3626V7.48492H7.72496V13.5951H14.9698V20.9927H7.72496V38.4066H0Z',
  'M17.5012 38.4066V0H24.9206V38.4066H17.5012Z',
  'M31.2708 38.4066V7.37581H26.71V0H43.5129V7.37581H38.9521V38.4066H31.2708Z',
  'M45.1495 38.3848V31.8818H52.9618V38.3848H45.1495Z',
  'M54.8167 38.4066L58.5264 0H71.5541L75.1983 38.4066H67.9316L67.3861 32.2091H62.7598L62.2798 38.4066H54.8167ZM63.3054 26.0772H66.7969L65.1166 6.54658H64.7674L63.3054 26.0772Z',
  'M77.2059 38.4066V0H84.6254V38.4066H77.2059Z',
];

type LogoBaseProps = Omit<SvgProps, 'width' | 'height' | 'viewBox' | 'color'> & {
  width?: number;
  color?: string;
};

function LogoBase({ width = LOGO_WIDTH, color, ...props }: LogoBaseProps) {
  return (
    <Svg
      accessibilityRole="image"
      accessibilityLabel="FIT.AI"
      width={width}
      height={(width * LOGO_HEIGHT) / LOGO_WIDTH}
      viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}
      {...props}
    >
      {LOGO_PATHS.map((path) => (
        <Path key={path} d={path} fill={color} />
      ))}
    </Svg>
  );
}

const StyledLogo = withUniwind(LogoBase, {
  width: { fromClassName: 'className', styleProperty: 'width' },
  color: { fromClassName: 'className', styleProperty: 'color' },
});

const logoVariants = cva('text-foreground', {
  variants: {
    size: {
      default: 'w-11',
      lg: 'w-21',
    },
  },
  defaultVariants: {
    size: 'default',
  },
});

type LogoProps = Omit<LogoBaseProps, 'width' | 'color' | 'className'> &
  VariantProps<typeof logoVariants> & { className?: string };

function Logo({ className, size, ...props }: LogoProps) {
  return <StyledLogo className={cn(logoVariants({ size }), className)} {...props} />;
}

export { Logo, type LogoProps };
