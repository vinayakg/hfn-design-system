import React, { useState } from 'react';
import IconGrid from '../components/IconGrid';
import { ICON_CLASSES } from '@/data/icon';
import { HFNToaster } from '@/index';

function Icons() {
  const [showToast, setShowToast] = useState(false);
  return (
    <div className="container-xl hfn-p-2">
      <div className="container-fluid">
        <h3 className="h3 border-b py-4 mb-4">Icons</h3>
        <p className="body">
          <b>Component Usage</b>
        </p>
        <button
          onClick={() => {
            setShowToast(true);
            setTimeout(() => setShowToast(false), 5000);
          }}
        >
          Show Success Toast
        </button>

        <HFNToaster
          severity="success"
          summary="Success message"
          detail="Success message will be displayed here"
          display={showToast}
          bordered={false}
        />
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
