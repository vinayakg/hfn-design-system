import { Meta, StoryFn } from '@storybook/react';
import { HFNIcon, IconProps } from './index';
import IconTemplate from './Icon.docs.mdx';

export default {
  title: 'Components/Icon',
  component: HFNIcon,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: IconTemplate,
    },
    viewMode: 'docs',
  },
  argTypes: {
    name: {
      control: { type: 'select' },
      options: ['home', 'user', 'settings', 'search', 'logout'],
    },
    size: {
      control: { type: 'range', min: 8, max: 128, step: 1 },
    },
    color: { control: 'color' },
  },
  // these default args will be merged into EVERY story that has an `args` key
  args: {
    name: 'home',
    size: 32,
    color: '#000000',
  },
} as Meta<IconProps>;

const Template: StoryFn<IconProps> = (args) => <HFNIcon {...args} />;

export const Primary = Template.bind({});
