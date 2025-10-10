import React from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';

export interface RangeSliderProps {
  /** if range=false, value is a single number.  
      if range=true, value is [minVal, maxVal] */
  value: number | [number, number];

  /** callback matches the shape of value */
  onChange: (val: number | [number, number]) => void;

  min?: number;
  max?: number;
  step?: number;

  trackColor?: string;
  rangeColor?: string;
  thumbColor?: string;

  showValueLabel?: boolean;
  labelPosition?: 'top' | 'bottom';
  valueLabelClassName?: string;

  tooltip?: boolean;
  tooltipClassName?: string;

  /** default=false */
  range?: boolean;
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

      showValueLabel = true,
      labelPosition = 'top',
      valueLabelClassName = 'mt-1 text-xs text-gray-700',

      tooltip = false,
      tooltipClassName = 'px-2 py-1 rounded bg-white text-black border border-[#c6c6c6] w-10 text-center text-xs',

      range = false,
    },
    ref
  ) => {
    // Normalize to an array of numbers for Radix
    const sliderValues: number[] = range
      ? (value as [number, number])
      : [value as number];

    // When Radix tells us the thumbs moved, call onChange with the right shape
    const handleValueChange = (vals: number[]) => {
      if (range) {
        onChange(vals as [number, number]);
      } else {
        onChange(vals[0]);
      }
    };

    return (
      <SliderPrimitive.Root
        ref={ref}
        value={sliderValues}
        onValueChange={handleValueChange}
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
        {sliderValues.map((val, idx) => (
          <SliderPrimitive.Thumb
            key={idx}
            className={`group relative z-10 flex items-center justify-center w-6 h-6 rounded-full cursor-pointer ${thumbColor}`}
          >
            {tooltip ? (
              <div
                className={[
                  'absolute left-1/2 -translate-x-1/2',
                  'pointer-events-none transition-opacity',
                  labelPosition === 'bottom'
                    ? 'top-full mt-1'
                    : 'bottom-full mb-1',
                  tooltipClassName,
                ].join(' ')}
              >
                {val}
              </div>
            ) : (
              showValueLabel && (
                <div
                  className={[
                    'absolute left-1/2 -translate-x-1/2',
                    labelPosition === 'bottom'
                      ? 'top-full mt-1'
                      : 'bottom-full mb-1',
                    valueLabelClassName,
                  ].join(' ')}
                >
                  {val}
                </div>
              )
            )}
          </SliderPrimitive.Thumb>
        ))}
      </SliderPrimitive.Root>
    );
  }
);

Slider.displayName = 'HFNSlider';
