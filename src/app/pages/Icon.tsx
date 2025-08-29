import React from 'react';
import IconGrid from '../components/IconGrid';
import { ICON_CLASSES } from '@/data/icon';

function Icons() {
  return (
    <div className="container-xl">
      <div className="container-fluid">
        <h3 className="h3 border-b py-4 mb-4">Icons</h3>
        <p className="body">
          <b>Component Usage</b>
        </p>
        <p className="hfn-bg-blue-P50">
          Use the Icon component by passing the desired icon name and optional
          size:
        </p>
        <p>{`<HFNIcon name="activity" size={20} className="hfn-text-blue-P300" />`}</p>
        <br />
        <IconGrid icons={ICON_CLASSES} />
      </div>
    </div>
  );
}

export default Icons;
