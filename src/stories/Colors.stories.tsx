// src/stories/Colors.stories.tsx
import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import ColorBox, { ColorBoxProps } from '@/components/demo/ColorBox';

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
  <div className="w-[150px] flex flex-col items-center">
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

    <div className="mt-1.5 text-xs text-center font-mono break-all">
      {label}
    </div>

    {hex && <div className="text-gray-600 text-xs">{hex}</div>}
  </div>
);

// --------- AllColors ---------

export const AllColors: StoryFn = () => (
  <div>
    <h3 className="hfn-h4">Color Palette</h3>
    <hr className="title-br" />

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
    <hr className="title-br" />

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

// --------- TextClassVariants ---------

export const TextClassVariants: StoryFn = () => (
  <div>
    <h3 className="hfn-h4">Text Color Classes</h3>
    <hr className="title-br" />

    {Object.entries(textTokens).map(([group, shades]) => (
      <section key={group} className="mb-8">
        <div className="flex flex-wrap gap-4">
          {shades.map((shade) => {
            const cls = `hfn-${group}-${shade}`;
            const label = cls;

            return (
              <Swatch key={shade} label={label} textClass={cls}>
                <h3 className="hfn-h3">What is Lorem?</h3>
                <p>
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s
                </p>
              </Swatch>
            );
          })}
        </div>
      </section>
    ))}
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
