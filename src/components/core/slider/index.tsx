// src/components/core/slider/index.tsx
import React from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';

export interface RangeSliderProps {
  value: [number, number];
  onChange: (val: [number, number]) => void;

  // Radix slider props
  min?: number;
  max?: number;
  step?: number;

  // styling
  trackColor?: string;
  rangeColor?: string;
  thumbColor?: string;

  // NEW:
  // showValueLabel: permanently show the value below each thumb
  showValueLabel?: boolean;

  // If you still want the animated tooltip on press
  tooltip?: boolean;
  tooltipClassName?: string;
  valueLabelClassName?: string;
  range: boolean;
}

type SliderRef = React.ElementRef<typeof SliderPrimitive.Root>;

export const Slider = React.forwardRef<SliderRef, RangeSliderProps>(
  (
    {
      value,
      onChange,
      min = 0,
      max = 100,
      step = 1,

      trackColor = 'bg-[#E4E7EC]',
      rangeColor = 'bg-[var(--theme-color-primary)]',
      thumbColor = 'bg-white border border-[var(--theme-color-primary)]',

      // NEW:
      showValueLabel = true,
      // tooltip = false,
      // tooltipClassName = "px-2 py-1 text-xs rounded-md bg-gray-800 text-white",
      valueLabelClassName = 'mt-1 text-xs text-gray-700',
    },
    ref
  ) => {
    // const [activeThumb, setActiveThumb] = React.useState<number | null>(null);

    return (
      <SliderPrimitive.Root
        ref={ref}
        value={value}
        onValueChange={(val) => onChange(val as [number, number])}
        min={min}
        max={max}
        step={step}
        style={{ touchAction: 'none' }}
        className="relative flex items-center w-full h-8"
      >
        {/* Track */}
        <SliderPrimitive.Track
          className={`relative grow h-2 rounded-full ${trackColor} overflow-visible`}
        >
          <SliderPrimitive.Range
            className={`absolute h-full rounded-full ${rangeColor}`}
          />
        </SliderPrimitive.Track>

        {/* Thumbs */}
        {value.map((val, idx) => (
          <SliderPrimitive.Thumb
            key={idx}
            // onPointerDown={() => setActiveThumb(idx)}
            // onPointerUp={() => setActiveThumb(null)}
            className={`relative z-10 flex items-center justify-center w-6 h-6 rounded-full cursor-pointer ${thumbColor}`}
          >
            {/* 1) Permanently show value below thumb if requested */}
            {showValueLabel && (
              <div
                className={`absolute top-full left-1/2 -translate-x-1/2 ${valueLabelClassName}`}
              >
                {val}
              </div>
            )}

            {/* 2) Optional animated tooltip on press */}
            {/* {tooltip && (
              <AnimatePresence>
                {activeThumb === idx && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: -30 }}
                    exit={{ opacity: 0, y: 5 }}
                    transition={{ duration: 0.2 }}
                    style={{ pointerEvents: "none" }}
                    className={`absolute left-1/2 -translate-x-1/2 ${tooltipClassName}`}
                  >
                    {val}
                  </motion.div>
                )}
              </AnimatePresence>
            )} */}
          </SliderPrimitive.Thumb>
        ))}
      </SliderPrimitive.Root>
    );
  }
);

Slider.displayName = 'HFNSlider';
