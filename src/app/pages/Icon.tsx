import React, { useState } from 'react';
import IconGrid from '../components/IconGrid';
import { ICON_CLASSES } from '@/data/icon';
import { HFNAlertModal } from '@/index';

function Icons() {
  const [isDialogOpen, setIsDialogOpen] = useState(true);
  return (
    <div className="hfn-p-10">
      <div>
        <h3 className="hfn-h3 border-b py-4 mb-4">Icons</h3>
        <IconGrid icons={ICON_CLASSES} />
        <HFNAlertModal
          open={isDialogOpen}
          title="Sample Dialog"
          icon="codesandbox"
          defaultOpen
          onCancel={() => {
            setIsDialogOpen(false);
          }}
        >
          <p className="hfn-px-6">
            Heartfulness is a simple, effective meditation practice designed to
            help you relax, focus, and grow in harmony with yourself and the
            world around you.
          </p>
        </HFNAlertModal>
      </div>
    </div>
  );
}

export default Icons;
