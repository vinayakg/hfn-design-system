import React from 'react';
import * as RadixTooltip from '@radix-ui/react-tooltip';

export type TooltipProps = {
  children: React.ReactNode;
  /** The main tooltip text */
  content?: React.ReactNode;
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
  variant = 'black',
  side = 'top',
  sideOffset = 6,
}) => {
  // background + text colors
  const variantStyles: Record<string, string> = {
    default: 'bg-[var(--theme-color-primary)] text-white',
    black: 'bg-black text-white',
    white: 'bg-white text-gray-800',
  };

  // arrow fill color (must match the bg)
  const arrowStyles: Record<string, string> = {
    default: 'fill-[var(--theme-color-primary)]',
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
                rounded-lg hfn-p-3 text-s max-w-xs
                shadow-lg flex flex-col items-start
                animate-in fade-in-0 zoom-in-0 leading-none
                text-sm
                `}
          >
            <div className="font-semibold">{content}</div>
            {supportText && (
              <div className="hfn-mt-2 text-sm">{supportText}</div>
            )}
            <RadixTooltip.Arrow className={arrowStyles[variant]} />
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  );
};

Tooltip.displayName = 'HFNTooltip';
