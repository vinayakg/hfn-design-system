import * as React from 'react';

export interface IconProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  color?: string;
  size?: number;
}

const HFNIcon = React.forwardRef<SVGSVGElement, IconProps>(
  ({ name, size = 32, color = '' }, ref) => {
    return (
      <svg ref={ref} width={size} height={size} style={{ color }} fill="none">
        <use href={`/images/icons.svg#${name}`} />
      </svg>
    );
  }
);

HFNIcon.displayName = 'HFNIcon';

export { HFNIcon };
