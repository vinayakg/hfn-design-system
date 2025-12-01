import * as React from 'react';
import { ICONS } from '../../../../src/icons';

// 2) Extract the valid icon names
export type IconName = keyof typeof ICONS;

export interface IconProps extends React.HTMLAttributes<HTMLDivElement> {
  name: IconName;
  color?: string;
  fill?: string;
  size?: number;
}

const HFNIcon = React.forwardRef<HTMLSpanElement, IconProps>(
  ({ name, size = 18, color, fill }, ref) => {
    const iconColor = color ?? 'var(--theme-color-primary)';

    const icon = ICONS[name];

    if (!icon) {
      return <span style={{ color }}>Unknown icon: {name}</span>;
    }

    return (
      <span
        style={{
          width: size,
          height: size,
          display: 'inline-flex',
          color: iconColor,
          fill: fill ?? iconColor,
        }}
        ref={ref}
        dangerouslySetInnerHTML={{ __html: icon.svg }}
      />
    );
  }
);

HFNIcon.displayName = 'HFNIcon';

export { HFNIcon };
