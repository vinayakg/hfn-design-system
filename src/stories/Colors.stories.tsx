import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import ColorBox, { ColorBoxProps } from '@/components/demo/ColorBox';

export default {
  title: 'Tokens/Colors',
  component: ColorBox,
  parameters: {
    options: {
      showPanel: false,
    },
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

const Template: StoryFn<ColorBoxProps> = (args) => <ColorBox {...args} />;

// your tokens map
const tokens: Record<string, string[]> = {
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

// your tokens map
const textToken: Record<string, string[]> = {
  text: ['light', 'dark-paragraph', 'disabled', 'normal', 'dark'],
};

// helper to read the CSS var we dumped from SCSS
function getCustomProp(name: string): string {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
}

// your existing “AllColors” story
export const AllColors: StoryFn = () => (
  <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
    <h1 className="hfn-h3">Color Palette</h1>
    <hr className="hr-h3" />
    {Object.entries(tokens).map(([group, shades]) => (
      <section key={group} style={{ marginBottom: 32 }}>
        <h2 style={{ textTransform: 'capitalize', marginBottom: 8 }}>
          {group}
        </h2>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          {shades.map((shade) => {
            const varName = `--hfn-color-${group}-${shade}`;
            const hex = getCustomProp(varName);

            return (
              <div
                key={varName}
                style={{
                  width: 150,
                  textAlign: 'center',
                  fontSize: 12,
                }}
              >
                <div
                  className={`hfn-bg-${group}-${shade}`}
                  style={{
                    height: 80,
                    borderRadius: 4,
                    border: '1px solid #ddd',
                  }}
                />
                <div style={{ marginTop: 4 }}>
                  <code>
                    {group}-{shade}
                  </code>
                </div>
                <div style={{ color: '#555' }}>{hex}</div>
              </div>
            );
          })}
        </div>
      </section>
    ))}
  </div>
);

AllColors.parameters = {
  options: { showPanel: false },
  controls: {
    disable: true,
  },
};

// NEW: a story to demo class‐based variants (text, background, border)
export const BgClassVariants: StoryFn = () => {
  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h1 className="hfn-h3">Background Classes</h1>
      <hr className="hr-h3" />
      {Object.entries(tokens).map(([group, shades]) => (
        <section key={group} style={{ marginBottom: 32 }}>
          <h3
            style={{
              textTransform: 'capitalize',
              margin: '0 0 8px 4px',
              fontSize: 18,
            }}
          >
            {group}
          </h3>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 16,
            }}
          >
            {shades.map((shade) => {
              const className = `hfn-bg-${group}-${shade}`;
              return (
                <div
                  key={shade}
                  style={{
                    width: 150,
                    // keep squares if you want fixed aspect ratio:
                    // height: 100,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  {/* Color swatch */}
                  <div
                    className={`${className} hfn-text-inverse`}
                    style={{
                      width: '100%',
                      height: 60,
                      borderRadius: 4,
                      border: '1px solid #ddd',
                    }}
                  />

                  {/* Class name caption */}
                  <div
                    style={{
                      marginTop: 6,
                      fontSize: 12,
                      textAlign: 'center',
                      fontFamily: 'monospace',
                      wordBreak: 'break-all',
                    }}
                  >
                    {className}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};

BgClassVariants.parameters = {
  controls: {
    disable: true,
  },
};

export const TextClassVariants: StoryFn = () => {
  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h1 className="hfn-h3">Text Color Classes</h1>
      <hr className="hr-h3" />
      {Object.entries(textToken).map(([group, shades]) => (
        <section key={group} style={{ marginBottom: 32 }}>
          <h3
            style={{
              textTransform: 'capitalize',
              margin: '0 0 8px 4px',
              fontSize: 18,
            }}
          >
            {group}
          </h3>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 16,
            }}
          >
            {shades.map((shade) => {
              const className = `hfn-${group}-${shade}`;
              return (
                <div
                  key={shade}
                  style={{
                    width: 150,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  <div
                    className={className}
                    style={{
                      width: '100%',
                      height: 60,
                      border: '1px solid #ddd',
                      borderRadius: 4,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    Text sample
                  </div>

                  {/* Class name caption */}
                  <div
                    style={{
                      marginTop: 6,
                      fontSize: 12,
                      textAlign: 'center',
                      fontFamily: 'monospace',
                      wordBreak: 'break-all',
                    }}
                  >
                    {className}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};

TextClassVariants.parameters = {
  controls: {
    disable: true,
  },
};

export const Demo = Template.bind({});
Demo.args = {
  bgClass: 'hfn-bg-blue-P100',
  textClass: 'hfn-text-dark-paragraph',
  children: 'Hello Storybook!',
};
