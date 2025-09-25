import React from 'react';
import * as RadixTooltip from '@radix-ui/react-tooltip';

export type TooltipProps = {
  children: React.ReactNode;
  /** The main tooltip text */
  content: React.ReactNode;
  /** Optional smaller support text below */
  supportText?: React.ReactNode;
  /** color variant */
  variant?: 'default' | 'black' | 'white';
  /** direction of popup */
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** offset from the trigger */
  sideOffset?: number;
};

export const Tooltip: React.FC<TooltipProps> = ({
  children,
  content,
  supportText,
  variant = 'default',
  side = 'top',
  sideOffset = 6,
}) => {
  // background + text colors
  const variantStyles: Record<string, string> = {
    default: 'bg-gray-800 text-white',
    black: 'bg-black text-white',
    white: 'bg-white text-gray-800 border border-gray-200',
  };

  // arrow fill color (must match the bg)
  const arrowStyles: Record<string, string> = {
    default: 'fill-gray-800',
    black: 'fill-black',
    white: 'fill-white',
  };

  return (
    <RadixTooltip.Provider delayDuration={0} skipDelayDuration={0}>
      <RadixTooltip.Root>
        <RadixTooltip.Trigger asChild>
          <span className="inline-block">{children}</span>
        </RadixTooltip.Trigger>
        <RadixTooltip.Portal>
          <RadixTooltip.Content
            side={side}
            sideOffset={sideOffset}
            className={`
                ${variantStyles[variant]}
                rounded-md px-3 py-2 text-sm max-w-xs
                shadow-lg flex flex-col items-start
                animate-in fade-in-0 zoom-in-0
                `}
          >
            <div>{content}</div>
            {supportText && (
              <div className="mt-1 text-xs opacity-80">{supportText}</div>
            )}
            <RadixTooltip.Arrow className={arrowStyles[variant]} />
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  );
};
