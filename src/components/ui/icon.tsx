import * as React from 'react';

export interface IconProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  className?: string;
  size?: number;
}

export const Icon = React.forwardRef<SVGSVGElement, IconProps>(
  ({ name, size = 32, className = '' }, ref) => {
    return (
      <svg
        ref={ref}
        width={size}
        height={size}
        className={className}
        fill="none"
      >
        <use href={`/images/icons.svg#${name}`} />
      </svg>
    );
  }
);

Icon.displayName = 'Icon';
