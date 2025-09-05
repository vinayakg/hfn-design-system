import React from 'react';
import IconGrid from '../components/IconGrid';
import { ICON_CLASSES } from '@/data/icon';

function Icons() {
  return (
    <div className="hfn-p-10">
      <div>
        <h3 className="hfn-h3 border-b py-4 mb-4">Icons</h3>
        <IconGrid icons={ICON_CLASSES} />
      </div>
    </div>
  );
}

export default Icons;
