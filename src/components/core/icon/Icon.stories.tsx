import { Meta, StoryFn } from '@storybook/react';
import { HFNIcon, IconProps } from './index';
import IconTemplate from './Icon.docs.mdx';
import IconGrid from '@/app/components/IconGrid';
import { ICON_CLASSES } from '@/data/icon';

export default {
  title: 'Components/Icon',
  component: HFNIcon,
  tags: ['autodocs'],
  parameters: {
    docs: { page: IconTemplate },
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
  args: {
    name: 'home',
    size: 32,
    color: '#000000',
  },
} as Meta<IconProps>;

const Template: StoryFn<IconProps> = (args) => <HFNIcon {...args} />;

// new “Grid” story using your IconGrid component
export const AllIcons: StoryFn = () => (
  <IconGrid icons={ICON_CLASSES} size={24} />
);

// disable ALL controls for this story
AllIcons.parameters = {
  controls: {
    disable: true,
    // if you don’t want the “There are no controls for this story” message:
    hideNoControlsWarning: true,
  },
};

export const Demo = Template.bind({});
