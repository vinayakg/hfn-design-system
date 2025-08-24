import React from 'react';
import { HFNIcon } from '@/components/core/icon'; // adjust your path

interface IconGridProps {
  icons: string[];
  size?: number;
  containerClassName?: string;
  itemClassName?: string;
  iconClassName?: string;
}

const IconGrid: React.FC<IconGridProps> = ({
  icons,
  size = 20,
  containerClassName = 'hfn-container-grid grid',
  itemClassName = 'p-1 col-span-2 hfn-md-col-3 hfn-lg-col-2 text-center bg-white',
  iconClassName = 'hfn-text-blue-P300',
}) => (
  <div className={containerClassName}>
    <div className="row">
      {icons.map((name) => (
        <div key={name} className={itemClassName}>
          <div className="flex justify-center">
            <HFNIcon name={name} size={size} className={iconClassName} />
          </div>
          <h4 className="font-semibold mb-4">{name}</h4>
        </div>
      ))}
    </div>
  </div>
);

export default IconGrid;
