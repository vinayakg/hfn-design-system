import * as React from 'react';
import { Sprite } from './Sprite';
import spriteContent from '../../../../public/images/icons.svg?raw';

export interface IconProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  color?: string;
  size?: number;
}

const HFNIcon = React.forwardRef<SVGSVGElement, IconProps>(
  ({ name, size = 32, color }, ref) => {
    const iconColor = color ?? 'var(--theme-color-primary)';

    return (
      <>
        <Sprite spriteContent={spriteContent} />
        <svg
          ref={ref}
          width={size}
          height={size}
          style={{ color: iconColor }}
          fill="none"
        >
          <use href={`#${name}`} />
        </svg>
      </>
    );
  }
);

HFNIcon.displayName = 'HFNIcon';

export { HFNIcon };
