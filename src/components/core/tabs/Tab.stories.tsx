import { Meta, StoryObj } from '@storybook/react';
import { Tabs as HFNTab, HFNTabItem, HFNTabProps } from './index';
import TabTemplate from './Tabs.docs.mdx';

// some default items so your args table has something to show
const defaultItems: HFNTabItem[] = [
  {
    id: 'tab1',
    label: 'Tab 1',
    content: 'This is content 1',
    icon: 'activity',
  },
  { id: 'tab2', label: 'Tab 2', content: 'This is content 2', icon: 'cast' },
  {
    id: 'tab3',
    label: 'Tab 3',
    content: 'This is content 3',
    icon: 'inbox',
  },
  {
    id: 'tab4',
    label: 'Tab 4',
    content: 'This is content 3',
    icon: 'map-pin',
    disabled: true,
  },
];

const meta: Meta<HFNTabProps> = {
  title: 'Components/Tab',
  component: HFNTab,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: TabTemplate,
    },
  },
  decorators: [], // if you need theme providers, etc.
  argTypes: {
    // RadixTabs.Root props
    defaultValue: {
      control: 'text',
      description: 'initially selected tab value',
    },
    header: {
      control: 'text',
      description: 'Optional header/title for the entire Tabs component',
    },
    onViewAll: {
      action: 'onViewAll',
      description:
        'Callback fired when the "View All" button is clicked (Optional)',
    },
    onValueChange: {
      action: 'valueChanged',
      description: 'fired when you switch tabs',
    },
    orientation: { control: 'radio', options: ['horizontal', 'vertical'] },
    activationMode: { control: 'radio', options: ['automatic', 'manual'] },
    dir: { control: 'radio', options: ['ltr', 'rtl'] },
    // your custom props
    items: {
      control: 'object',
      description: 'array of tabs (value,label,content)',
    },
    listProps: {
      control: 'object',
      description: 'override props passed to the TabList',
    },
    size: {
      control: { type: 'radio' },
      options: ['sm', 'md', 'lg'],
      description: 'size variant for the tabs',
      table: {
        defaultValue: { summary: 'medium' },
      },
    },
    triggerMinWidth: {
      control: 'text',
      description: 'Minimum width for each tab trigger (e.g. "80px", "6rem")',
      table: { defaultValue: { summary: 'auto' } },
    },
  },
  args: {
    defaultValue: 'tab1',
    orientation: 'horizontal',
    activationMode: 'automatic',
    variant: 'line',
    items: defaultItems,
    listProps: { 'aria-label': 'Demo Tabs' },
    size: 'md',
    triggerMinWidth: '120px',
  },
};

export default meta;

type Story = StoryObj<HFNTabProps>;

export const Demo: Story = {};
