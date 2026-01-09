'use client';

import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Smartphone, Tablet } from 'lucide-react';
import { HFNButton } from '@/components/core/button';

type ViewMode = 'mobile' | 'tablet';

const DEVICE_PRESETS = {
  mobile: {
    width: 375,
    height: 667,
    frameClass: 'rounded-[28px] border-[10px] border-black bg-black',
  },
  tablet: {
    width: 800,
    height: 1024,
    frameClass: 'rounded-[24px] border-[12px] border-black bg-black',
  },
};

function MobilePreview() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const iframeSrc = searchParams.get('url') || '/';

  const [view, setView] = useState<ViewMode>('mobile');
  const device = DEVICE_PRESETS[view];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col items-center gap-4 py-6">
      <div className="fixed z-[9999] top-30 right-6">
        <HFNButton
          onClick={() => navigate('/inspiration')}
          variant="solid"
          color="primary"
          size="md"
          iconName="arrow-left"
          iconPosition="left"
          label="Back"
        />
      </div>
      {/* Device Switch */}
      <div className="flex gap-2 rounded-lg bg-white p-1 shadow-sm">
        <button
          onClick={() => setView('mobile')}
          className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded-md cursor-pointer ${
            view === 'mobile'
              ? 'bg-gray-900 text-white'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Smartphone size={16} />
          Mobile
        </button>

        <button
          onClick={() => setView('tablet')}
          className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded-md cursor-pointer ${
            view === 'tablet'
              ? 'bg-gray-900 text-white'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Tablet size={16} />
          Tablet
        </button>
      </div>

      {/* Device Frame */}
      <div
        className={`flex items-center justify-center ${device.frameClass}`}
        style={{
          width: device.width + 24,
          height: device.height + 24,
        }}
      >
        <iframe
          src={`${iframeSrc}?preview=iframe`}
          width={device.width}
          height={device.height}
          className="bg-white rounded-lg"
          loading="lazy"
          onLoad={() => window.scrollTo(0, 0)}
        />
      </div>
    </div>
  );
}

export default MobilePreview;
