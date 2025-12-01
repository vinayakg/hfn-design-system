import * as React from 'react';

import { HFNButton } from '@/components/core/button';

import type { EventSlide } from '../types';

const EventSlideComponent: React.FC<{ slide: EventSlide }> = ({ slide }) => {
  return (
    <div className="relative h-full min-h-[300px] rounded-2xl overflow-hidden mx-4">
      <div className="flex flex-col md:flex-row h-full">
        <div className="flex-1 p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              {slide.title}
            </h3>

            {slide.eventDates && slide.eventDates.length > 0 && (
              <div className="space-y-3 mb-6">
                {slide.eventDates.map((dateInfo, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="bg-blue-600 text-white rounded p-2 text-xs font-medium">
                      📅
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {dateInfo.label}
                      </p>
                      <p className="text-gray-600 text-sm">{dateInfo.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {slide.location && (
              <div className="flex items-center gap-2 text-gray-700 mb-6">
                <span>📍</span>
                <span className="underline">{slide.location.name}</span>
              </div>
            )}
          </div>

          {slide.buttons && slide.buttons.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {slide.buttons.map((button, idx) => (
                <HFNButton
                  key={idx}
                  label={button.label}
                  variant={button.variant || 'outline'}
                  color={button.color || 'primary'}
                  iconName={button.iconName}
                  onClick={button.onClick}
                />
              ))}
            </div>
          )}
        </div>

        {slide.image && (
          <div className="flex-1 relative">
            <img
              src={slide.image}
              alt={slide.imageAlt || slide.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default EventSlideComponent;
