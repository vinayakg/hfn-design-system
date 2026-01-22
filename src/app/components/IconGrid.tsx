// src/app/components/IconGrid.tsx
import React, { useState } from 'react';
import { HFNIcon, IconName } from '@/components/core/icon';

interface IconGridProps {
  icons: IconName[];
  size?: number;
  containerClassName?: string;
  itemClassName?: string;
  iconClassName?: string;
}

const IconGrid: React.FC<IconGridProps> = ({
  icons,
  size = 40,
  containerClassName = 'hfn-container-grid',
  itemClassName = 'p-1 hfn-grid-col-4 hfn-grid-col-md-3 hfn-grid-col-lg-2 text-center bg-white hover:bg-[var(--color-tertiary-50)] hfn-py-4 cursor-pointer',
  iconClassName = 'hfn-text-blue-P300',
}) => {
  // state to track which icon was just copied
  const [copiedName, setCopiedName] = useState<string | null>(null);

  // click handler to copy the icon's name
  const handleClick = async (name: string) => {
    try {
      await navigator.clipboard.writeText(name);
      setCopiedName(name);
      // clear the "copied" state after 1.5s
      setTimeout(() => setCopiedName(null), 1500);
    } catch (err) {
      console.error('Copy failed', err);
    }
  };

  return (
    <div className={containerClassName}>
      <div className="hfn-row">
        {icons.map((name) => (
          <div
            key={name}
            className={`${itemClassName} relative`} // make it relative so our overlay can be absolute
            onClick={() => handleClick(name)}
          >
            <div className="flex justify-center">
              <HFNIcon name={name} size={size} className={iconClassName} />
            </div>
            <span className="hfn-mb-4 hfn-mt-4 text-[14px]">{name}</span>

            {/*
              When this icon was just copied, show an overlay.
              We use absolute/flex to center it, plus a semitransparent
              backdrop.
            */}
            {copiedName === name && (
              <div
                className="
                absolute inset-0
                flex items-center justify-center
                bg-black bg-opacity-50
                text-white text-sm font-medium
              "
              >
                Copied!
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default IconGrid;
