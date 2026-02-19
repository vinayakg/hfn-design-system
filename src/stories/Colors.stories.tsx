// src/stories/Colors.stories.tsx
import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import ColorBox, { ColorBoxProps } from '@/components/demo/ColorBox';
import { HFNIcon } from '@/components/core/icon';

export default {
  title: 'Tokens/Colors',
  component: ColorBox,
  parameters: {
    options: { showPanel: false },
  },
  argTypes: {
    bgClass: {
      control: { type: 'text' },
      description: 'HFN Design system background color class',
    },
    textClass: {
      control: { type: 'text' },
      description: 'HFN Design system text color class',
    },
    children: {
      control: { type: 'text' },
      description: 'Content inside the box',
    },
  },
} as Meta<ColorBoxProps>;

// simple helper to read the CSS var we dumped from SCSS
function getCustomProp(name: string): string {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
}

const copyClassName = (className: string) => {
  navigator.clipboard.writeText(className);
  return true;
};

// your tokens map
const colorTokens: Record<string, string[]> = {
  blue: ['P50', 'P75', 'P100', 'P200', 'P300', 'P400', 'P500'],
  teel: ['P50', 'P75', 'P100', 'P200', 'P300', 'P400', 'P500'],
  violet: ['S50', 'S75', 'S100', 'S200', 'S300', 'S400', 'S500'],
  burgundy: ['S50', 'S75', 'S100', 'S200', 'S300', 'S400', 'S500'],
  tertiary: ['T50', 'T75', 'T100', 'T200', 'T300', 'T400', 'T500'],
  success: ['S50', 'S75', 'S100', 'S200', 'S300', 'S400', 'S500'],
  warning: ['W50', 'W75', 'W100', 'W200', 'W300', 'W400', 'W500'],
  error: ['E50', 'E75', 'E100', 'E200', 'E300', 'E400', 'E500'],
  grey: ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'],
  semantic: [
    'error',
    'warning',
    'success',
    'success-light',
    'error-light',
    'warning-light',
    'white',
  ],
};

const sampleOpacityBgClass = 'hfn-bg-blue-P300';

const opacityValue: number[] = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
// text tokens
const textTokens: Record<string, string[]> = {
  text: ['light', 'semi-dark', 'disabled', 'normal', 'dark'],
};

// reusable swatch card
interface SwatchProps {
  label: string;
  bgClass?: string;
  textClass?: string;
  children?: React.ReactNode;
  hex?: string;
}
const Swatch: React.FC<SwatchProps> = ({
  label,
  bgClass = '',
  textClass = '',
  children,
  hex,
}) => (
  <div className="min-w-[150px] max-w-[200px] flex flex-col items-center">
    <div
      className={`
        ${bgClass}
        ${textClass}
        w-full
        min-h-[60px]
        hfn-p-2
        border border-gray-100
        rounded
        flex items-center justify-center
      `}
    >
      {children && <span className="text-sm">{children}</span>}
    </div>

    <div className="hfn-mt-3 text-xs text-center break-all flex justify-center">
      {label}
      {label?.includes('hfn-') && (
        <span
          className="hfn-ml-2 cursor-pointer transition-colors"
          onClick={() => {
            copyClassName(label);
          }}
          title="Copy to clipboard"
        >
          <HFNIcon name="copy" color="#6f6f6f" size={14} />
        </span>
      )}
    </div>

    {hex && <div className="text-gray-600 text-xs">{hex}</div>}
  </div>
);

// --------- AllColors ---------

export const AllColors: StoryFn = () => (
  <div>
    <h3 className="hfn-h4">Color Palette</h3>
    <hr />

    {Object.entries(colorTokens).map(([group, shades]) => (
      <section key={group} className="mb-8">
        <h4 className="hfn-h5 my-2 capitalize">{group}</h4>

        <div className="flex flex-wrap gap-3">
          {shades.map((shade) => {
            const varName = `--hfn-color-${group}-${shade}`;
            const hex = getCustomProp(varName);
            const bgClass = `hfn-bg-${group}-${shade}`;

            return (
              <Swatch
                key={varName}
                label={`${group}-${shade}`}
                bgClass={bgClass}
                hex={hex}
              />
            );
          })}
        </div>
      </section>
    ))}
  </div>
);
AllColors.parameters = {
  controls: { disable: true },
  options: { showPanel: false },
};

// --------- BgClassVariants ---------

export const BgClassVariants: StoryFn = () => (
  <div>
    <h3 className="hfn-h4">Background Classes</h3>
    <hr />

    {Object.entries(colorTokens).map(([group, shades]) => (
      <section key={group} className="mb-8">
        <h4 className="capitalize mb-2 text-lg">{group}</h4>

        <div className="flex flex-wrap gap-4">
          {shades.map((shade) => {
            const cls = `hfn-bg-${group}-${shade} hfn-text-inverse`;
            const label = `hfn-bg-${group}-${shade}`;

            return <Swatch key={shade} label={label} bgClass={cls} />;
          })}
        </div>
      </section>
    ))}
  </div>
);
BgClassVariants.parameters = {
  controls: { disable: true },
};

// --------- BgClassVariants ---------

export const BgClassOpacity: StoryFn = () => (
  <div>
    <h3 className="hfn-h4">Background Opacity Classes</h3>

    <hr />

    <p className="text-sm text-gray-600 hfn-my-4">
      The opacity modifier can be used with any <code>hfn-bg-*</code> background
      class.
    </p>

    <div className="flex flex-wrap items-center gap-4 hfn-mt-10">
      {opacityValue.map((opacity) => {
        const cls = `${sampleOpacityBgClass}/${opacity} hfn-text-inverse`;
        const label = `${sampleOpacityBgClass}/${opacity}`;

        return <Swatch key={opacity} label={label} bgClass={cls} />;
      })}
    </div>
  </div>
);

BgClassOpacity.parameters = {
  controls: { disable: true },
};

// --------- TextClassVariants ---------

export const TextClassVariants: StoryFn = () => (
  <div>
    <h3 className="hfn-h4">Text Color Classes (List View)</h3>
    <hr />

    <ul className="list-none p-0">
      {Object.entries(textTokens).map(([group, shades]) => (
        <li key={group} className="mb-6">
          <ul className="list-none p-0 ml-4 space-y-4">
            {shades.map((shade) => {
              const cls = `hfn-${group}-${shade}`;
              return (
                <li key={shade} className="group p-3 border rounded">
                  {/* Row 1: Sample Text */}
                  <div className={cls}>Sample Text</div>

                  {/* Row 2: Classname + Copy Button */}
                  <div className="mt-1 flex justify-between items-center text-xs break-all">
                    <span>{cls}</span>
                    <span
                      className="hfn-ml-2 cursor-pointer transition-colors"
                      onClick={() => {
                        copyClassName(cls);
                      }}
                      title="Copy to clipboard"
                    >
                      <HFNIcon name="copy" color="#6f6f6f" size={14} />
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ul>
  </div>
);

TextClassVariants.parameters = {
  controls: { disable: true },
};

// --------- Demo ---------

const Template: StoryFn<ColorBoxProps> = (args) => <ColorBox {...args} />;

export const Demo = Template.bind({});
Demo.args = {
  bgClass: 'hfn-bg-blue-P100',
  textClass: 'hfn-text-semi-dark',
  children: 'Hello Storybook!',
};
